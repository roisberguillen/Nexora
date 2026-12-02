import {
  Account,
  Category,
  type LedgerRepository,
  LocalDate,
  Money,
  Transaction,
  Transfer,
  type TransferBundle,
} from "@nexora/domain";

import { DemoSeedError } from "./DemoSeedError";

export const DEMO_LEDGER_SEED_VERSION = 1;

export interface DemoLedgerSeed {
  readonly version: typeof DEMO_LEDGER_SEED_VERSION;
  readonly accounts: readonly Account[];
  readonly categories: readonly Category[];
  readonly transactions: readonly Transaction[];
  readonly transfers: readonly TransferBundle[];
}

export type DemoSeedStatus = "created" | "repaired" | "already_present";

export interface DemoSeedEntityCounts {
  readonly accounts: number;
  readonly categories: number;
  readonly transactions: number;
  readonly transfers: number;
}

export interface DemoSeedResult {
  readonly version: typeof DEMO_LEDGER_SEED_VERSION;
  readonly status: DemoSeedStatus;
  readonly inserted: DemoSeedEntityCounts;
}

export function createDemoLedgerSeed(): DemoLedgerSeed {
  const primaryAccount = Account.create({
    id: "demo-account-primary",
    name: "Conto quotidiano demo",
    type: "checking",
    institution: "Banca campione",
    currency: "EUR",
    openingBalance: Money.fromMinor(235_000n, "EUR"),
  });
  const reserveAccount = Account.create({
    id: "demo-account-reserve",
    name: "Riserva demo",
    type: "savings",
    institution: "Banca campione",
    currency: "EUR",
    openingBalance: Money.fromMinor(120_000n, "EUR"),
  });
  const goalAccount = Account.create({
    id: "demo-account-goal",
    name: "Obiettivo demo",
    type: "virtual_subaccount",
    currency: "EUR",
    parentAccountId: reserveAccount.id,
  });
  const cashAccount = Account.create({
    id: "demo-account-cash",
    name: "Portafoglio demo",
    type: "cash",
    currency: "EUR",
    openingBalance: Money.fromMinor(8_000n, "EUR"),
  });

  const incomeCategory = Category.create({
    id: "demo-category-income",
    name: "Compensi demo",
    kindScope: "income",
  });
  const expensesCategory = Category.create({
    id: "demo-category-expenses",
    name: "Spese demo",
    kindScope: "expense",
  });
  const housingCategory = Category.create({
    id: "demo-category-housing",
    name: "Casa demo",
    kindScope: "expense",
    parentId: expensesCategory.id,
  });
  const groceriesCategory = Category.create({
    id: "demo-category-groceries",
    name: "Spesa quotidiana demo",
    kindScope: "expense",
    parentId: expensesCategory.id,
  });
  const leisureCategory = Category.create({
    id: "demo-category-leisure",
    name: "Tempo libero demo",
    kindScope: "expense",
    parentId: expensesCategory.id,
  });

  const transactions = [
    Transaction.create({
      id: "demo-transaction-income",
      kind: "income",
      status: "booked",
      accountId: primaryAccount.id,
      amount: Money.fromMinor(240_000n, "EUR"),
      bookedDate: LocalDate.parse("2026-07-01"),
      payee: "Datore campione",
      description: "Compenso mensile dimostrativo",
      categoryId: incomeCategory.id,
    }),
    Transaction.create({
      id: "demo-transaction-housing",
      kind: "expense",
      status: "booked",
      accountId: primaryAccount.id,
      amount: Money.fromMinor(-78_000n, "EUR"),
      bookedDate: LocalDate.parse("2026-07-02"),
      payee: "Locatore campione",
      categoryId: housingCategory.id,
    }),
    Transaction.create({
      id: "demo-transaction-groceries",
      kind: "expense",
      status: "reconciled",
      accountId: primaryAccount.id,
      amount: Money.fromMinor(-6_540n, "EUR"),
      bookedDate: LocalDate.parse("2026-07-05"),
      payee: "Negozio campione",
      categoryId: groceriesCategory.id,
    }),
    Transaction.create({
      id: "demo-transaction-leisure",
      kind: "expense",
      status: "booked",
      accountId: primaryAccount.id,
      amount: Money.fromMinor(-3_250n, "EUR"),
      bookedDate: LocalDate.parse("2026-07-08"),
      payee: "Cinema campione",
      categoryId: leisureCategory.id,
    }),
    Transaction.create({
      id: "demo-transaction-cash",
      kind: "expense",
      status: "booked",
      accountId: cashAccount.id,
      amount: Money.fromMinor(-1_850n, "EUR"),
      bookedDate: LocalDate.parse("2026-07-10"),
      payee: "Esercente campione",
      categoryId: groceriesCategory.id,
    }),
    Transaction.create({
      id: "demo-transaction-cancelled",
      kind: "expense",
      status: "cancelled",
      accountId: primaryAccount.id,
      amount: Money.fromMinor(-9_900n, "EUR"),
      bookedDate: LocalDate.parse("2026-07-12"),
      payee: "Servizio campione",
      categoryId: leisureCategory.id,
      note: "Operazione annullata dimostrativa",
    }),
  ] as const;

  const debitTransaction = Transaction.create({
    id: "demo-transfer-debit",
    kind: "transfer",
    status: "booked",
    accountId: primaryAccount.id,
    amount: Money.fromMinor(-12_500n, "EUR"),
    bookedDate: LocalDate.parse("2026-07-15"),
    description: "Trasferimento interno dimostrativo",
  });
  const creditTransaction = Transaction.create({
    id: "demo-transfer-credit",
    kind: "transfer",
    status: "booked",
    accountId: reserveAccount.id,
    amount: Money.fromMinor(12_500n, "EUR"),
    bookedDate: LocalDate.parse("2026-07-15"),
    description: "Trasferimento interno dimostrativo",
  });
  const transfer = Transfer.create({
    id: "demo-transfer",
    debitTransaction,
    creditTransaction,
  });

  return Object.freeze({
    version: DEMO_LEDGER_SEED_VERSION,
    accounts: Object.freeze([primaryAccount, reserveAccount, goalAccount, cashAccount]),
    categories: Object.freeze([
      incomeCategory,
      expensesCategory,
      housingCategory,
      groceriesCategory,
      leisureCategory,
    ]),
    transactions: Object.freeze([...transactions]),
    transfers: Object.freeze([
      Object.freeze({
        transfer,
        debitTransaction,
        creditTransaction,
      }),
    ]),
  });
}

export function seedDemoLedger(repository: LedgerRepository): Promise<DemoSeedResult> {
  return seedDemoLedgerSafely(repository);
}

async function seedDemoLedgerSafely(repository: LedgerRepository): Promise<DemoSeedResult> {
  if (repository.insertDemoIfEmpty === undefined) {
    throw new DemoSeedError(
      "seed_conflict",
      "Impossibile verificare atomicamente l'archivio per i dati dimostrativi.",
    );
  }
  const seed = createDemoLedgerSeed();
  if ((await repository.insertDemoIfEmpty(seed)) !== true) {
    throw new DemoSeedError(
      "non_empty_ledger",
      "I dati dimostrativi richiedono un archivio finanziario vuoto e verificato.",
    );
  }
  return result("created", {
    accounts: seed.accounts.length,
    categories: seed.categories.length,
    transactions:
      seed.transactions.length +
      seed.transfers.reduce((total, bundle) => total + 2 + (bundle.feeTransaction ? 1 : 0), 0),
    transfers: seed.transfers.length,
  });
}

function result(status: DemoSeedStatus, inserted: DemoSeedEntityCounts): DemoSeedResult {
  return { version: DEMO_LEDGER_SEED_VERSION, status, inserted };
}
