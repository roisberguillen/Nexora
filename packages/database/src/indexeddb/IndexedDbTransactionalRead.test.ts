import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import { openIndexedDbLedger } from "./openIndexedDbLedger";
import { createDemoLedgerSeed, seedDemoLedger } from "../seed/demoLedgerSeed";
import {
  Account,
  Budget,
  InvestmentPosition,
  Loan,
  LocalDate,
  Money,
  RecurringRule,
  Transaction,
  TransactionSplit,
  Transfer,
} from "@nexora/domain";

describe("IndexedDB transactional producer", () => {
  it("reads requested stores in one real readonly transaction", async () => {
    const ledger = await openIndexedDbLedger({ databaseName: `home013-${Date.now()}` });
    try {
      const result = await ledger.repository.createTransactionalReadPort("idb-test").read({
        collections: ["accounts", "transactions", "categories"],
        historicalDataRequired: true,
      });
      expect(result.status).toBe("coherent");
      if (result.status === "coherent") {
        expect(result.provenance.backend).toBe("indexeddb");
        expect(result.provenance.transactionalEvidence).toBe("backend-transaction-complete");
        expect(result.batch).toEqual({ accounts: [], transactions: [], categories: [] });
      }
    } finally {
      await ledger.close();
    }
  });

  it("maps non-empty financial records to domain entities and preserves values", async () => {
    const ledger = await openIndexedDbLedger({ databaseName: `home013-seeded-${Date.now()}` });
    try {
      const seed = createDemoLedgerSeed();
      await seedDemoLedger(ledger.repository);
      const result = await ledger.repository.createTransactionalReadPort("idb-seeded").read({
        collections: ["accounts", "transactions", "categories"],
        historicalDataRequired: true,
      });
      expect(result.status).toBe("coherent");
      if (result.status === "coherent") {
        expect(result.batch.accounts).toHaveLength(seed.accounts.length);
        const expectedTransactions = [
          ...seed.transactions,
          ...seed.transfers.flatMap((bundle) => [
            bundle.debitTransaction,
            bundle.creditTransaction,
            ...(bundle.feeTransaction ? [bundle.feeTransaction] : []),
          ]),
        ];
        expect(result.batch.transactions).toHaveLength(expectedTransactions.length);
        expect(new Set(result.batch.transactions.map((item) => item.id)).size).toBe(
          expectedTransactions.length,
        );
        for (const expected of expectedTransactions) {
          const actual = result.batch.transactions.find((item) => item.id === expected.id);
          expect(actual?.amount.amountMinor).toBe(expected.amount.amountMinor);
          expect(actual?.amount.currency).toBe(expected.amount.currency);
          expect(actual?.kind).toBe(expected.kind);
          expect(actual?.accountId).toBe(expected.accountId);
        }
        expect(result.batch.accounts[0]).toHaveProperty("currency");
        expect(typeof result.batch.transactions[0]?.amount.amountMinor).toBe("bigint");
      }
    } finally {
      await ledger.close();
    }
  });

  it("verifies all nine collections and accounting edge cases", async () => {
    const ledger = await openIndexedDbLedger({ databaseName: `home013-all-${Date.now()}` });
    try {
      const seed = createDemoLedgerSeed();
      await seedDemoLedger(ledger.repository);
      const investmentAccount = Account.create({
        id: "r03-idb-investment",
        name: "Investimenti sintetici",
        type: "investment",
        currency: "EUR",
      });
      const loanAccount = Account.create({
        id: "r03-idb-loan",
        name: "Prestito sintetico",
        type: "loan",
        currency: "EUR",
      });
      await ledger.repository.saveAccount(investmentAccount);
      await ledger.repository.saveAccount(loanAccount);
      const archivedAccount = Account.create({
        id: "r04-idb-archived-account",
        name: "Archivio sintetico",
        type: "checking",
        currency: "EUR",
        isArchived: true,
      });
      await ledger.repository.saveAccount(archivedAccount);
      const splitTransaction = Transaction.create({
        id: "r04-idb-split-transaction",
        kind: "expense",
        status: "booked",
        accountId: seed.accounts[0]!.id,
        amount: Money.fromMinor(-1_000n, "EUR"),
        bookedDate: LocalDate.parse("2026-07-20"),
      });
      const split = TransactionSplit.create({
        id: "r04-idb-split",
        transactionId: splitTransaction.id,
        categoryId: seed.categories.find((item) => item.kindScope === "expense")!.id,
        amount: Money.fromMinor(-1_000n, "EUR"),
      });
      await ledger.repository.saveTransactionWithSplits(splitTransaction, [split]);
      const feeDebit = Transaction.create({
        id: "r04-idb-fee-debit",
        kind: "transfer",
        status: "booked",
        accountId: seed.accounts[0]!.id,
        amount: Money.fromMinor(-2_000n, "EUR"),
        bookedDate: LocalDate.parse("2026-07-21"),
      });
      const feeCredit = Transaction.create({
        id: "r04-idb-fee-credit",
        kind: "transfer",
        status: "booked",
        accountId: seed.accounts[1]!.id,
        amount: Money.fromMinor(2_000n, "EUR"),
        bookedDate: LocalDate.parse("2026-07-21"),
      });
      const fee = Transaction.create({
        id: "r04-idb-fee",
        kind: "expense",
        status: "booked",
        accountId: seed.accounts[0]!.id,
        amount: Money.fromMinor(-25n, "EUR"),
        bookedDate: LocalDate.parse("2026-07-21"),
      });
      const feeTransfer = Transfer.create({
        id: "r04-idb-fee-transfer",
        debitTransaction: feeDebit,
        creditTransaction: feeCredit,
        feeTransaction: fee,
      });
      await ledger.repository.saveTransfer({
        transfer: feeTransfer,
        debitTransaction: feeDebit,
        creditTransaction: feeCredit,
        feeTransaction: fee,
      });
      const budget = Budget.create({
        id: "r03-idb-budget",
        period: "2026-07",
        amount: Money.fromMinor(50_000n, "EUR"),
        firstAlertPercentage: 60,
        secondAlertPercentage: 90,
      });
      const loan = Loan.create({
        id: "r03-idb-loan-record",
        accountId: loanAccount.id,
        lender: "Lender sintetico",
        installment: Money.fromMinor(7_200n, "EUR"),
        remainingPrincipal: Money.fromMinor(200_000n, "EUR"),
      });
      const position = InvestmentPosition.create({
        id: "r03-idb-position",
        accountId: investmentAccount.id,
        name: "ETF sintetico",
        costBasis: Money.fromMinor(100_000n, "EUR"),
        currentValue: Money.fromMinor(105_000n, "EUR"),
        valuationDate: LocalDate.parse("2026-07-31"),
        symbol: "SYN",
        units: "10",
      });
      const recurring = RecurringRule.create({
        id: "r03-idb-recurring",
        name: "Stipendio sintetico",
        kind: "income",
        accountId: seed.accounts[0]!.id,
        amount: Money.fromMinor(200_000n, "EUR"),
        frequencyUnit: "month",
        nominalDay: 1,
        nextNominalDate: LocalDate.parse("2026-08-01"),
      });
      await ledger.repository.saveBudget(budget);
      await ledger.repository.saveLoan(loan);
      await ledger.repository.saveInvestmentPosition(position);
      await ledger.repository.saveRecurringRule(recurring);
      const result = await ledger.repository.createTransactionalReadPort("r03-idb").read({
        collections: [
          "accounts",
          "transactions",
          "categories",
          "transfers",
          "transactionSplits",
          "investmentPositions",
          "budgets",
          "loans",
          "recurringRules",
        ],
        historicalDataRequired: true,
      });
      expect(result.status).toBe("coherent");
      if (result.status !== "coherent") return;
      expect(result.batch.accounts.map((item) => item.id)).toEqual(
        expect.arrayContaining([investmentAccount.id, loanAccount.id, archivedAccount.id]),
      );
      expect(result.batch.categories.length).toBe(seed.categories.length);
      expect(result.batch.categories.map((item) => item.id).sort()).toEqual(
        seed.categories.map((item) => item.id).sort(),
      );
      expect(result.batch.transfers.map((item) => item.id)).toContain(
        seed.transfers[0]!.transfer.id,
      );
      expect(result.batch.transfers.map((item) => item.id)).toContain(feeTransfer.id);
      expect(result.batch.transactionSplits.map((item) => item.id)).toEqual([split.id]);
      expect(result.batch.transactionSplits[0]!.transactionId).toBe(splitTransaction.id);
      expect(result.batch.transactionSplits[0]!.amount.amountMinor).toBe(split.amount.amountMinor);
      expect(result.batch.investmentPositions.map((item) => item.id)).toEqual([position.id]);
      expect(result.batch.budgets.map((item) => item.id)).toEqual([budget.id]);
      expect(result.batch.loans.map((item) => item.id)).toEqual([loan.id]);
      expect(result.batch.recurringRules.map((item) => item.id)).toEqual([recurring.id]);
      expect(feeDebit.amount.add(feeCredit.amount).amountMinor).toBe(0n);
      expect(result.batch.transactions.find((item) => item.id === fee.id)?.amount.amountMinor).toBe(
        -25n,
      );
      expect(result.batch.investmentPositions[0]!.currentValue.amountMinor).toBe(105_000n);
      expect(result.batch.budgets[0]!.amount.amountMinor).toBe(50_000n);
      expect(result.batch.loans[0]!.remainingPrincipal.amountMinor).toBe(200_000n);
      expect(result.batch.recurringRules[0]!.amount.amountMinor).toBe(200_000n);

      await ledger.repository.trashTransaction(seed.transactions[0]!.id);
      const afterTrash = await ledger.repository.createTransactionalReadPort("r04-idb-trash").read({
        collections: ["transactions"],
        historicalDataRequired: true,
      });
      expect(afterTrash.status).toBe("coherent");
      if (afterTrash.status === "coherent")
        expect(afterTrash.batch.transactions.map((item) => item.id)).not.toContain(
          seed.transactions[0]!.id,
        );
      const historical = await ledger.repository
        .createTransactionalReadPort("r04-idb-history")
        .read({
          collections: ["accounts"],
          historicalDataRequired: true,
        });
      expect(historical.status).toBe("coherent");
      if (historical.status === "coherent")
        expect(
          historical.batch.accounts.find((item) => item.id === archivedAccount.id)?.isArchived,
        ).toBe(true);
    } finally {
      await ledger.close();
    }
  });

  it("keeps a concurrent write outside the completed transactional snapshot", async () => {
    const ledger = await openIndexedDbLedger({ databaseName: `home013-r05-${Date.now()}` });
    try {
      const seed = createDemoLedgerSeed();
      await seedDemoLedger(ledger.repository);
      const first = await ledger.repository.createTransactionalReadPort("r05-idb").read({
        collections: ["accounts", "transactions"],
        historicalDataRequired: true,
      });
      expect(first.status).toBe("coherent");
      if (first.status !== "coherent") return;
      const account = seed.accounts[0]!;
      await ledger.repository.updateAccount(account.update({ name: "replaced-ledger" }));
      expect(first.batch.accounts.find((item) => item.id === account.id)?.name).toBe(account.name);
      const second = await ledger.repository.createTransactionalReadPort("r05-idb").read({
        collections: ["accounts"],
        historicalDataRequired: true,
      });
      expect(second.status).toBe("coherent");
      if (second.status === "coherent")
        expect(second.batch.accounts.find((item) => item.id === account.id)?.name).toBe(
          "replaced-ledger",
        );
    } finally {
      await ledger.close();
    }
  });

  it("does not return a coherent batch after the connection is closed", async () => {
    const ledger = await openIndexedDbLedger({ databaseName: `home013-close-${Date.now()}` });
    const port = ledger.repository.createTransactionalReadPort("r05-close");
    ledger.close();
    const result = await port.read({ collections: ["accounts"], historicalDataRequired: true });
    expect(result.status).not.toBe("coherent");
  });

  it("isolates mutable batch containers from the repository", async () => {
    const ledger = await openIndexedDbLedger({ databaseName: `home013-r06-${Date.now()}` });
    try {
      const seed = createDemoLedgerSeed();
      await seedDemoLedger(ledger.repository);
      const result = await ledger.repository.createTransactionalReadPort("r06-idb").read({
        collections: ["accounts", "transactions"],
        historicalDataRequired: true,
      });
      expect(result.status).toBe("coherent");
      if (result.status !== "coherent") return;
      const accounts = result.batch.accounts as Array<(typeof result.batch.accounts)[number]>;
      accounts.pop();
      expect(await ledger.repository.listAccounts()).toHaveLength(seed.accounts.length);
      expect(result.batch.accounts).toHaveLength(seed.accounts.length - 1);
    } finally {
      await ledger.close();
    }
  });
});
