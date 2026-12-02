import { readLedgerSnapshot } from "@nexora/application";
import type {
  Account,
  AllocationPlan,
  Budget,
  Category,
  ImportBatch,
  InvestmentPosition,
  Loan,
  MonthlyJournal,
  RecurringRule,
  Tag,
  Transaction,
  TransactionSplit,
  TrashedTransaction,
} from "@nexora/domain";
import type { Ledger } from "@nexora/database";

import { buildAccountsViewModel, type AccountsViewModel } from "./accounts/buildAccountsViewModel";
import {
  buildDashboardViewModel,
  type DashboardViewModel,
  type DashboardLedgerData,
} from "./dashboard/buildDashboardViewModel";
import {
  buildTransactionsViewModel,
  type TransactionsViewModel,
} from "./transactions/buildTransactionsViewModel";

export interface AppModels {
  readonly demoSeedAllowed: boolean;
  readonly dashboardData: DashboardLedgerData;
  readonly financialLedgerStatus: FinancialLedgerStatus;
  readonly budgets: readonly Budget[];
  readonly loans: readonly Loan[];
  readonly investmentPositions: readonly InvestmentPosition[];
  readonly monthlyJournals: readonly MonthlyJournal[];
  readonly importBatches: readonly ImportBatch[];
  readonly recurringRules: readonly RecurringRule[];
  readonly allocationPlans: readonly AllocationPlan[];
  readonly rawAccounts: readonly Account[];
  readonly rawTransactions: readonly Transaction[];
  readonly transactionSplits: readonly TransactionSplit[];
  readonly accounts: AccountsViewModel;
  readonly categories: readonly Category[];
  readonly tags: readonly Tag[];
  readonly trashedTransactions: readonly TrashedTransaction[];
  readonly dashboard: DashboardViewModel;
  readonly transactions: TransactionsViewModel;
}

export type FinancialLedgerStatus = "empty" | "non-empty" | "unknown";

/** An empty observation is only conclusive when the caller can establish a consistent read. */
export function classifyFinancialLedger(
  collections: readonly (readonly unknown[] | undefined)[],
  consistent: boolean,
): FinancialLedgerStatus {
  if (collections.length !== 7 || collections.some((collection) => !Array.isArray(collection))) {
    return "unknown";
  }
  if (collections.some((collection) => collection!.length > 0)) return "non-empty";
  return consistent ? "empty" : "unknown";
}

/** Identifies a failed derived UI model without exposing ledger contents. */
export class AppModelBuildError extends Error {
  public constructor(
    readonly model: "accounts" | "dashboard" | "transactions",
    cause: unknown,
  ) {
    super(`The ${model} UI model could not be built.`, { cause });
    this.name = "AppModelBuildError";
  }
}

export async function loadAppModels(
  ledger: Ledger,
  financialMonthStartDay = 1,
): Promise<AppModels> {
  const snapshot = await readLedgerSnapshot(ledger.repository);
  const {
    accounts,
    allocationPlans,
    budgets,
    categories,
    importBatches,
    investmentPositions,
    loans,
    monthlyJournals,
    recurringRules,
    tags,
    transactions,
    transactionTagsByTransactionId,
    transactionSplits,
    transfers,
    trashedTransactions,
  } = snapshot;
  const financialCollections = [
    accounts,
    transactions,
    transfers,
    budgets,
    recurringRules,
    loans,
    investmentPositions,
  ];
  const observedStatus = classifyFinancialLedger(financialCollections, false);
  // The models are read separately. Only an atomic absence proof can upgrade unknown to empty;
  // retained rows or a write between reads leave the outcome unknown, never a false zero.
  let financialLedgerStatus = observedStatus;
  if (
    observedStatus === "unknown" &&
    financialCollections.every(Array.isArray) &&
    ledger.repository.hasFinancialEntities !== undefined &&
    (await ledger.repository.hasFinancialEntities()) === false
  ) {
    financialLedgerStatus = "empty";
  }
  let demoSeedAllowed = false;
  if (
    financialLedgerStatus === "empty" &&
    ledger.repository.canSeedDemo &&
    ledger.repository.insertDemoIfEmpty
  ) {
    try {
      demoSeedAllowed = (await ledger.repository.canSeedDemo()) === true;
    } catch {
      demoSeedAllowed = false;
    }
  }
  const dashboardData: DashboardLedgerData = {
    accounts,
    categories,
    budgets,
    loans,
    investmentPositions,
    recurringRules,
    transactions,
    transactionSplits,
    transfers,
    financialMonthStartDay,
  };
  let accountsModel: AccountsViewModel;
  let dashboardModel: DashboardViewModel;
  let transactionsModel: TransactionsViewModel;
  try {
    accountsModel = buildAccountsViewModel({ accounts, transactions });
  } catch (cause) {
    throw new AppModelBuildError("accounts", cause);
  }
  try {
    dashboardModel = buildDashboardViewModel(dashboardData);
  } catch (cause) {
    throw new AppModelBuildError("dashboard", cause);
  }
  try {
    transactionsModel = buildTransactionsViewModel({
      accounts,
      categories,
      transactions,
      transfers,
      transactionTagsByTransactionId,
    });
  } catch (cause) {
    throw new AppModelBuildError("transactions", cause);
  }
  return {
    demoSeedAllowed,
    dashboardData,
    financialLedgerStatus,
    allocationPlans,
    budgets,
    loans,
    investmentPositions,
    monthlyJournals,
    importBatches,
    recurringRules,
    rawAccounts: accounts,
    rawTransactions: transactions,
    transactionSplits,
    categories,
    tags,
    trashedTransactions,
    accounts: accountsModel,
    dashboard: dashboardModel,
    transactions: transactionsModel,
  };
}
