import { describe, expect, it } from "vitest";
import { createInMemoryTransactionalReadPort, InMemoryLedgerRepository } from "../index";
import { createDemoLedgerSeed } from "../seed/demoLedgerSeed";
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

describe("in-memory transactional backend", () => {
  it("reads authentic empty collections with per-read identities", async () => {
    const repository = new InMemoryLedgerRepository();
    const port = createInMemoryTransactionalReadPort(repository, "memory-test");
    const first = await port.read({
      collections: ["accounts", "transactions"],
      historicalDataRequired: true,
    });
    const second = await port.read({ collections: ["accounts"], historicalDataRequired: true });
    expect(first.status).toBe("coherent");
    expect(first.status === "coherent" && first.batch).toEqual({ accounts: [], transactions: [] });
    expect(second.status).toBe("coherent");
    if (first.status === "coherent" && second.status === "coherent") {
      expect(first.provenance.ledgerIdentity).toBe("memory-test");
      expect(first.provenance.readIdentity).not.toBe(second.provenance.readIdentity);
    }
  });

  it("returns a detached batch snapshot", async () => {
    const repository = new InMemoryLedgerRepository();
    const port = createInMemoryTransactionalReadPort(repository, "memory-test");
    const result = await port.read({ collections: ["categories"], historicalDataRequired: true });
    expect(result.status).toBe("coherent");
    if (result.status === "coherent") expect(result.batch.categories).toEqual([]);
  });

  it("reads non-empty typed financial entities and keeps the snapshot stable", async () => {
    const repository = new InMemoryLedgerRepository();
    const seed = createDemoLedgerSeed();
    await repository.insertDemoIfEmpty(seed);
    const port = createInMemoryTransactionalReadPort(repository, "memory-seeded");
    const result = await port.read({
      collections: ["accounts", "transactions"],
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
      const before = result.batch.accounts[0]?.name;
      const account = result.batch.accounts[0]!;
      await repository.updateAccount(account.update({ name: "changed" }));
      expect((await repository.findAccountById(account.id))?.name).toBe("changed");
      expect(result.batch.accounts[0]?.name).toBe(before);
    }
  });

  it("keeps read identities distinct across ports sharing a ledger identity", async () => {
    const repository = new InMemoryLedgerRepository();
    const first = await createInMemoryTransactionalReadPort(repository, "shared").read({
      collections: ["accounts"],
      historicalDataRequired: true,
    });
    const second = await createInMemoryTransactionalReadPort(repository, "shared").read({
      collections: ["accounts"],
      historicalDataRequired: true,
    });
    if (first.status === "coherent" && second.status === "coherent")
      expect(first.provenance.readIdentity).not.toBe(second.provenance.readIdentity);
  });

  it("verifies all nine collections and accounting edge cases", async () => {
    const repository = new InMemoryLedgerRepository();
    const seed = createDemoLedgerSeed();
    await repository.insertDemoIfEmpty(seed);
    const investmentAccount = Account.create({
      id: "r03-investment-account",
      name: "Investimenti sintetici",
      type: "investment",
      currency: "EUR",
    });
    const loanAccount = Account.create({
      id: "r03-loan-account",
      name: "Prestito sintetico",
      type: "loan",
      currency: "EUR",
    });
    await repository.saveAccount(investmentAccount);
    await repository.saveAccount(loanAccount);
    const archivedAccount = Account.create({
      id: "r04-archived-account",
      name: "Archivio sintetico",
      type: "checking",
      currency: "EUR",
      isArchived: true,
    });
    await repository.saveAccount(archivedAccount);
    const splitTransaction = Transaction.create({
      id: "r04-split-transaction",
      kind: "expense",
      status: "booked",
      accountId: seed.accounts[0]!.id,
      amount: Money.fromMinor(-1_000n, "EUR"),
      bookedDate: LocalDate.parse("2026-07-20"),
    });
    const split = TransactionSplit.create({
      id: "r04-split",
      transactionId: splitTransaction.id,
      categoryId: seed.categories.find((item) => item.kindScope === "expense")!.id,
      amount: Money.fromMinor(-1_000n, "EUR"),
    });
    await repository.saveTransactionWithSplits(splitTransaction, [split]);
    const feeDebit = Transaction.create({
      id: "r04-fee-debit",
      kind: "transfer",
      status: "booked",
      accountId: seed.accounts[0]!.id,
      amount: Money.fromMinor(-2_000n, "EUR"),
      bookedDate: LocalDate.parse("2026-07-21"),
    });
    const feeCredit = Transaction.create({
      id: "r04-fee-credit",
      kind: "transfer",
      status: "booked",
      accountId: seed.accounts[1]!.id,
      amount: Money.fromMinor(2_000n, "EUR"),
      bookedDate: LocalDate.parse("2026-07-21"),
    });
    const fee = Transaction.create({
      id: "r04-fee",
      kind: "expense",
      status: "booked",
      accountId: seed.accounts[0]!.id,
      amount: Money.fromMinor(-25n, "EUR"),
      bookedDate: LocalDate.parse("2026-07-21"),
    });
    const feeTransfer = Transfer.create({
      id: "r04-fee-transfer",
      debitTransaction: feeDebit,
      creditTransaction: feeCredit,
      feeTransaction: fee,
    });
    await repository.saveTransfer({
      transfer: feeTransfer,
      debitTransaction: feeDebit,
      creditTransaction: feeCredit,
      feeTransaction: fee,
    });
    const budget = Budget.create({
      id: "r03-budget",
      period: "2026-07",
      amount: Money.fromMinor(50_000n, "EUR"),
      firstAlertPercentage: 60,
      secondAlertPercentage: 90,
    });
    const loan = Loan.create({
      id: "r03-loan",
      accountId: loanAccount.id,
      lender: "Lender sintetico",
      installment: Money.fromMinor(7_200n, "EUR"),
      remainingPrincipal: Money.fromMinor(200_000n, "EUR"),
    });
    const position = InvestmentPosition.create({
      id: "r03-position",
      accountId: investmentAccount.id,
      name: "ETF sintetico",
      costBasis: Money.fromMinor(100_000n, "EUR"),
      currentValue: Money.fromMinor(105_000n, "EUR"),
      valuationDate: LocalDate.parse("2026-07-31"),
      symbol: "SYN",
      units: "10",
    });
    const recurring = RecurringRule.create({
      id: "r03-recurring",
      name: "Stipendio sintetico",
      kind: "income",
      accountId: seed.accounts[0]!.id,
      amount: Money.fromMinor(200_000n, "EUR"),
      frequencyUnit: "month",
      nominalDay: 1,
      nextNominalDate: LocalDate.parse("2026-08-01"),
    });
    await repository.saveBudget(budget);
    await repository.saveLoan(loan);
    await repository.saveInvestmentPosition(position);
    await repository.saveRecurringRule(recurring);

    const result = await createInMemoryTransactionalReadPort(repository, "r03-memory").read({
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
    expect(result.batch.accounts.map((item) => item.id).sort()).toEqual(
      repository
        .listAccountsSync()
        .map((item) => item.id)
        .sort(),
    );
    expect(result.batch.transactions.map((item) => item.id).sort()).toEqual(
      repository
        .listTransactionsSync()
        .map((item) => item.id)
        .sort(),
    );
    expect(result.batch.accounts.map((item) => item.id)).toEqual(
      expect.arrayContaining([investmentAccount.id, loanAccount.id, archivedAccount.id]),
    );
    expect(result.batch.categories.length).toBe(seed.categories.length);
    expect(result.batch.categories.map((item) => item.id).sort()).toEqual(
      seed.categories.map((item) => item.id).sort(),
    );
    expect(result.batch.transfers.map((item) => item.id)).toContain(seed.transfers[0]!.transfer.id);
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

    await repository.trashTransaction(seed.transactions[0]!.id);
    const afterTrash = await createInMemoryTransactionalReadPort(repository, "r04-trash").read({
      collections: ["transactions"],
      historicalDataRequired: true,
    });
    expect(afterTrash.status).toBe("coherent");
    if (afterTrash.status === "coherent")
      expect(afterTrash.batch.transactions.map((item) => item.id)).not.toContain(
        seed.transactions[0]!.id,
      );
    const historical = await createInMemoryTransactionalReadPort(repository, "r04-history").read({
      collections: ["accounts"],
      historicalDataRequired: true,
    });
    expect(historical.status).toBe("coherent");
    if (historical.status === "coherent")
      expect(
        historical.batch.accounts.find((item) => item.id === archivedAccount.id)?.isArchived,
      ).toBe(true);
  });

  it("keeps a concurrent write outside the completed transactional snapshot", async () => {
    const repository = new InMemoryLedgerRepository();
    const seed = createDemoLedgerSeed();
    await repository.insertDemoIfEmpty(seed);
    const first = await createInMemoryTransactionalReadPort(repository, "r05-memory").read({
      collections: ["accounts", "transactions"],
      historicalDataRequired: true,
    });
    expect(first.status).toBe("coherent");
    if (first.status !== "coherent") return;
    const account = seed.accounts[0]!;
    await repository.updateAccount(account.update({ name: "replaced-ledger" }));
    expect(first.batch.accounts.find((item) => item.id === account.id)?.name).toBe(account.name);
    const second = await createInMemoryTransactionalReadPort(repository, "r05-memory").read({
      collections: ["accounts"],
      historicalDataRequired: true,
    });
    expect(second.status).toBe("coherent");
    if (second.status === "coherent")
      expect(second.batch.accounts.find((item) => item.id === account.id)?.name).toBe(
        "replaced-ledger",
      );
  });

  it("isolates mutable batch containers from the repository", async () => {
    const repository = new InMemoryLedgerRepository();
    const seed = createDemoLedgerSeed();
    await repository.insertDemoIfEmpty(seed);
    const result = await createInMemoryTransactionalReadPort(repository, "r06-memory").read({
      collections: ["accounts", "transactions"],
      historicalDataRequired: true,
    });
    expect(result.status).toBe("coherent");
    if (result.status !== "coherent") return;
    const accounts = result.batch.accounts as Array<(typeof result.batch.accounts)[number]>;
    accounts.pop();
    expect(repository.listAccountsSync()).toHaveLength(seed.accounts.length);
    expect(result.batch.accounts).toHaveLength(seed.accounts.length - 1);
    expect(repository.listTransactionsSync()).toHaveLength(
      seed.transactions.length + seed.transfers.length * 2,
    );
  });
});
