import { classifyErrorName, createSafeLogger } from "@nexora/config";
import {
  capturePortableLedgerSnapshot,
  encodePortableLedgerSnapshot,
  seedDemoLedger,
  type Ledger,
} from "@nexora/database";
import { executeConfirmedAllocationPlans, LocalDate } from "@nexora/domain";
import { AppShell, ErrorBoundary, type GlobalSearchResult, type QuickAction } from "@nexora/ui";
import { lazy, Suspense, useEffect, useRef, useState } from "react";

import {
  createLedgerAccount,
  setLedgerAccountArchived,
  updateLedgerAccount,
  type CreateLedgerAccountInput,
  type UpdateLedgerAccountInput,
} from "./accounts/accountCommands";
import { AccountsPage } from "./accounts/AccountsPage";
import { CategoriesPage } from "./categories/CategoriesPage";
import { TagsPage } from "./tags/TagsPage";
import {
  createLedgerCategory,
  installDefaultCategoryTaxonomy,
  updateLedgerCategory,
  type CategoryInput,
} from "./categories/categoryCommands";
import { createLedgerTag, updateLedgerTag, type TagInput } from "./tags/tagCommands";
import { Dashboard } from "./dashboard/Dashboard";
import {
  createManualTransaction,
  createTransfer,
  updateManualTransaction,
  type CreateManualTransactionInput,
  type CreateTransferInput,
} from "./transactions/transactionCommands";
import { loadAppModels, type AppModels } from "./appModels";
import { TransactionsPage } from "./transactions/TransactionsPage";
import { commitMoneyManagerImport } from "./imports/importCommands";
import { RecurringPage } from "./recurring/RecurringPage";
import {
  createRecurringRule,
  updateRecurringRule,
  type RecurringRuleInput,
} from "./recurring/recurringCommands";
import {
  createAllocationPlan,
  deleteAllocationPlan,
  updateAllocationPlan,
  type AllocationPlanInput,
} from "./recurring/allocationCommands";
import { BudgetsPage } from "./budgets/BudgetsPage";
import {
  createBudget,
  deactivateBudget,
  updateBudget,
  type BudgetInput,
} from "./budgets/budgetCommands";
import { LoansPage } from "./loans/LoansPage";
import { createLoan, deleteLoan, updateLoan, type LoanInput } from "./loans/loanCommands";
import { InvestmentsPage } from "./investments/InvestmentsPage";
import {
  createInvestmentPosition,
  deleteInvestmentPosition,
  updateInvestmentPosition,
  type InvestmentPositionInput,
} from "./investments/investmentCommands";
import { ExportsPage } from "./exports/ExportsPage";
import { BackupPage } from "./backup/BackupPage";
import { JournalPage } from "./journal/JournalPage";
import {
  deleteMonthlyJournal,
  saveMonthlyJournal,
  type MonthlyJournalInput,
} from "./journal/journalCommands";
import { AnalyticsPage } from "./analytics/AnalyticsPage";
import { ProfilePage } from "./profile/ProfilePage";
import { SettingsPage } from "./settings/SettingsPage";
import { readAppPreferences } from "./settings/preferences";
import { NotificationsPage } from "./notifications/NotificationsPage";
import { PrivacySecurityPage } from "./security/PrivacySecurityPage";
import { AppLockScreen } from "./security/AppLockScreen";
import {
  getAppLockTimeoutMilliseconds,
  readAppLock,
  verifyAppLock,
  type AppLockConfig,
} from "./security/appLock";
import { resetLocalApp } from "./reset/resetLocalApp";
import {
  createVerifiedResetBackup,
  previewFinancialReset,
  writeFinancialResetReceipt,
} from "./reset/financialReset";
import { readTotalResetReport, runTotalReset, writeTotalResetReport } from "./reset/totalReset";
import { GoogleDriveSessionProvider } from "./cloud/GoogleDriveSession";
import { useGoogleDriveSession } from "./cloud/GoogleDriveSessionContext";
import { StartupLoadingScreen } from "./startup/StartupLoadingScreen";
import { StartupRecoveryScreen } from "./startup/StartupRecoveryScreen";
import {
  selectableRecoveryArchives,
  StartupRecoveryRequiredError,
  writeRecoverySelection,
} from "./startup/StartupRecovery";
import {
  createStartupDiagnostics,
  serializeStartupDiagnostics,
} from "./startup/StartupDiagnostics";
import type { StartupBootstrap } from "./startup/StartupBootstrap";
import type {
  StartupErrorCode,
  StartupFailureDetail,
  StartupFailureCategory,
  StartupProgressEvent,
} from "./startup/StartupOrchestrator";
import type { StorageArchiveInspection } from "./startup/StorageDiscovery";

const logger = createSafeLogger();
const ImportsPage = lazy(async () => {
  const module = await import("./imports/ImportsPage");
  return { default: module.ImportsPage };
});

interface ReadyLedgerState extends AppModels {
  readonly ledger: Ledger;
  readonly status: "ready";
}

type LedgerState =
  | { readonly status: "loading" }
  | { readonly status: "error"; readonly error: unknown }
  | ReadyLedgerState;

interface AppProps {
  readonly ledgerPromise: Promise<Ledger>;
  readonly startupBootstrap?: Pick<StartupBootstrap, "getFailure" | "getProgress" | "subscribe">;
  readonly startupDiagnostics?: () => StartupDiagnosticsContext;
  readonly seedLedger?: typeof seedDemoLedger;
  /** Optional paired Local Hub bridge. Network failures never block local ledger writes. */
  readonly localLedgerSyncSink?: {
    recordSnapshot(payload: Uint8Array): Promise<void>;
  };
}

export interface StartupDiagnosticsContext {
  readonly archives: readonly StorageArchiveInspection[];
  readonly errorCode?: StartupErrorCode;
  readonly failureCategory?: StartupFailureCategory;
  readonly failureDetail?: StartupFailureDetail;
  readonly selectedBackend?: Ledger["storageKind"];
}

export function App(props: AppProps) {
  return (
    <GoogleDriveSessionProvider>
      <AppContent {...props} />
    </GoogleDriveSessionProvider>
  );
}

function AppContent({
  ledgerPromise,
  seedLedger = seedDemoLedger,
  startupBootstrap,
  startupDiagnostics,
  localLedgerSyncSink,
}: AppProps) {
  const googleDriveSession = useGoogleDriveSession();
  const route = useAppRoute();
  const [ledgerState, setLedgerState] = useState<LedgerState>({
    status: "loading",
  });
  const modelRevision = useRef(0);
  const activeMutations = useRef(0);
  const [startupProgress, setStartupProgress] = useState<StartupProgressEvent | undefined>(() =>
    startupBootstrap?.getProgress(),
  );
  const [isSeeding, setIsSeeding] = useState(false);
  const [homePeriod, setHomePeriod] = useState<string | undefined>(undefined);
  const [homeChartMode, setHomeChartMode] = useState<"barre" | "torta">("barre");
  const [hasSeedFeedback, setHasSeedFeedback] = useState(false);
  const [demoError, setDemoError] = useState<string | undefined>(undefined);
  const [appLockConfig, setAppLockConfig] = useState<AppLockConfig | undefined>(() =>
    readAppLock(),
  );
  const [isAppLocked, setIsAppLocked] = useState(() => readAppLock() !== undefined);
  const [totalResetReport] = useState(() => readTotalResetReport());
  const [financialMonthStartDay, setFinancialMonthStartDay] = useState(
    () => readAppPreferences().financialMonthStartDay,
  );

  useEffect(() => {
    if (!appLockConfig || isAppLocked) return;
    let timeoutId: number | undefined;
    const refreshTimeout = () => {
      if (timeoutId) window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(
        () => setIsAppLocked(true),
        getAppLockTimeoutMilliseconds(appLockConfig),
      );
    };
    window.addEventListener("pointerdown", refreshTimeout);
    window.addEventListener("keydown", refreshTimeout);
    refreshTimeout();
    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
      window.removeEventListener("pointerdown", refreshTimeout);
      window.removeEventListener("keydown", refreshTimeout);
    };
  }, [appLockConfig, isAppLocked]);

  useEffect(() => {
    let isActive = true;
    const revision = ++modelRevision.current;

    void ledgerPromise
      .then(async (ledger) => ({
        ...(await loadAppModels(ledger, financialMonthStartDay)),
        ledger,
      }))
      .then(
        ({
          accounts,
          allocationPlans,
          budgets,
          loans,
          investmentPositions,
          monthlyJournals,
          categories,
          dashboard,
          dashboardData,
          financialLedgerStatus,
          demoSeedAllowed,
          importBatches,
          recurringRules,
          rawAccounts,
          rawTransactions,
          transactionSplits,
          tags,
          trashedTransactions,
          transactions,
          ledger,
        }) => {
          if (!isActive || revision !== modelRevision.current || activeMutations.current !== 0) {
            return;
          }
          logger.info("persistence.opened", {
            component: "persistence",
            status: "completed",
            storageKind: ledger.storageKind,
          });
          setLedgerState({
            accounts,
            allocationPlans,
            budgets,
            loans,
            investmentPositions,
            monthlyJournals,
            categories,
            dashboard,
            dashboardData,
            financialLedgerStatus,
            demoSeedAllowed,
            importBatches,
            recurringRules,
            ledger,
            rawAccounts,
            rawTransactions,
            transactionSplits,
            status: "ready",
            tags,
            trashedTransactions,
            transactions,
          });
        },
      )
      .catch((error: unknown) => {
        if (!isActive || revision !== modelRevision.current) {
          return;
        }
        const diagnostics = startupDiagnostics?.();
        console.error(
          "[Nexora startup] ledger bootstrap failed.",
          JSON.stringify({
            category: diagnostics?.failureCategory ?? "unknown",
            code: diagnostics?.errorCode ?? "NX-START-001",
            phase: startupBootstrap?.getProgress()?.phase ?? "unknown",
            selectedBackend: diagnostics?.selectedBackend ?? "none",
          }),
        );
        console.error(
          "[Nexora startup] technical cause.",
          error instanceof Error
            ? `${error.name}: ${error.message}\n${error.stack ?? ""}`
            : "UnknownError",
        );
        logger.error("persistence.failed", {
          component: "persistence",
          status: "failed",
          errorName: classifyErrorName(error),
        });
        setLedgerState({ error, status: "error" });
      });

    return () => {
      isActive = false;
    };
  }, [financialMonthStartDay, ledgerPromise, startupBootstrap, startupDiagnostics]);

  useEffect(() => startupBootstrap?.subscribe(setStartupProgress), [startupBootstrap]);

  const addDemoData = async (): Promise<void> => {
    if (
      ledgerState.status !== "ready" ||
      ledgerState.financialLedgerStatus !== "empty" ||
      !ledgerState.demoSeedAllowed ||
      isSeeding ||
      activeMutations.current !== 0
    ) {
      return;
    }

    activeMutations.current += 1;
    let seedRevision = ++modelRevision.current;
    setLedgerState((current) =>
      current.status === "ready" ? { ...current, financialLedgerStatus: "unknown" } : current,
    );
    setIsSeeding(true);
    setDemoError(undefined);
    let seedInProgress = true;
    setHasSeedFeedback(false);
    logger.info("persistence.demo-seed", {
      component: "persistence",
      status: "started",
      storageKind: ledgerState.ledger.storageKind,
    });

    try {
      await seedLedger(ledgerState.ledger.repository);
      activeMutations.current -= 1;
      seedInProgress = false;
      const revision = ++modelRevision.current;
      seedRevision = revision;
      const models = await loadAppModels(ledgerState.ledger, financialMonthStartDay);
      if (revision === modelRevision.current && activeMutations.current === 0) {
        setLedgerState((current) =>
          current.status === "ready" ? { ...current, ...models } : current,
        );
      }
      setHasSeedFeedback(true);
      logger.info("persistence.demo-seed", {
        component: "persistence",
        status: "completed",
        storageKind: ledgerState.ledger.storageKind,
      });
    } catch (error) {
      if (seedInProgress) activeMutations.current -= 1;
      logger.error("persistence.demo-seed", {
        component: "persistence",
        status: "failed",
        errorName: classifyErrorName(error),
        storageKind: ledgerState.ledger.storageKind,
      });
      if (seedRevision === modelRevision.current && activeMutations.current === 0) {
        setDemoError(
          "Impossibile caricare i dati dimostrativi: l'archivio non è vuoto o non è verificabile. I dati esistenti non sono stati sostituiti.",
        );
        try {
          const models = await loadAppModels(ledgerState.ledger, financialMonthStartDay);
          if (seedRevision === modelRevision.current && activeMutations.current === 0) {
            setLedgerState((current) =>
              current.status === "ready" ? { ...current, ...models } : current,
            );
          }
        } catch {
          // Preserve unknown and the explicit error if a fresh read is not possible.
        }
      }
    } finally {
      setIsSeeding(false);
    }
  };

  const mutateLedger = async (operation: (ledger: Ledger) => Promise<void>): Promise<void> => {
    if (ledgerState.status !== "ready") {
      return;
    }
    activeMutations.current += 1;
    ++modelRevision.current;
    setLedgerState((current) =>
      current.status === "ready" ? { ...current, financialLedgerStatus: "unknown" } : current,
    );
    let failed = false;
    let operationError: unknown;
    try {
      await operation(ledgerState.ledger);
    } catch (error) {
      failed = true;
      operationError = error;
    } finally {
      activeMutations.current -= 1;
    }
    if (failed) {
      if (activeMutations.current === 0) {
        const revision = ++modelRevision.current;
        try {
          const models = await loadAppModels(ledgerState.ledger, financialMonthStartDay);
          if (revision === modelRevision.current && activeMutations.current === 0) {
            setLedgerState((current) =>
              current.status === "ready" ? { ...current, ...models } : current,
            );
          }
        } catch {
          // Keep the conservative unknown state and propagate the original mutation error.
        }
      }
      throw operationError;
    }
    if (localLedgerSyncSink !== undefined) {
      try {
        const snapshot = await capturePortableLedgerSnapshot(ledgerState.ledger.repository);
        await localLedgerSyncSink.recordSnapshot(encodePortableLedgerSnapshot(snapshot));
      } catch (error) {
        logger.warn("sync.snapshot-deferred", {
          component: "local-sync",
          status: "deferred",
          errorName: classifyErrorName(error),
        });
      }
    }
    if (activeMutations.current !== 0) return;
    const revision = ++modelRevision.current;
    const models = await loadAppModels(ledgerState.ledger, financialMonthStartDay);
    if (revision === modelRevision.current && activeMutations.current === 0) {
      setLedgerState((current) =>
        current.status === "ready" ? { ...current, ...models } : current,
      );
    }
  };

  const createAccount = (input: CreateLedgerAccountInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await createLedgerAccount(ledger.repository, input);
    });

  const updateAccount = (accountId: string, input: UpdateLedgerAccountInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await updateLedgerAccount(ledger.repository, accountId, input);
    });

  const setAccountArchived = (accountId: string, isArchived: boolean): Promise<void> =>
    mutateLedger(async (ledger) => {
      await setLedgerAccountArchived(ledger.repository, accountId, isArchived);
    });

  const createCategory = (input: CategoryInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await createLedgerCategory(ledger.repository, input);
    });
  const installCategoryDefaults = (): Promise<void> =>
    mutateLedger(async (ledger) => {
      await installDefaultCategoryTaxonomy(ledger.repository);
    });
  const updateCategory = (
    id: string,
    input: CategoryInput & { readonly isArchived: boolean },
  ): Promise<void> =>
    mutateLedger(async (ledger) => {
      await updateLedgerCategory(ledger.repository, id, input);
    });
  const deleteUnusedCategory = (id: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await ledger.repository.deleteUnusedCategory(id);
    });
  const mergeCategory = (sourceId: string, targetId: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await ledger.repository.mergeCategory(sourceId, targetId);
    });

  const createTag = (input: TagInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await createLedgerTag(ledger.repository, input);
    });
  const updateTag = (
    id: string,
    input: TagInput & { readonly isArchived: boolean },
  ): Promise<void> =>
    mutateLedger(async (ledger) => {
      await updateLedgerTag(ledger.repository, id, input);
    });
  const deleteUnusedTag = (id: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await ledger.repository.deleteUnusedTag(id);
    });
  const mergeTag = (sourceId: string, targetId: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await ledger.repository.mergeTag(sourceId, targetId);
    });
  const removeTagGlobally = (id: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await ledger.repository.removeTagGlobally(id);
    });

  const createManualMovement = async (
    input: CreateManualTransactionInput,
  ): Promise<readonly string[]> => {
    let salaryAllocationPlanIds: readonly string[] = [];
    await mutateLedger(async (ledger) => {
      const transaction = await createManualTransaction(ledger.repository, input);
      const [rules, plans] = await Promise.all([
        ledger.repository.listRecurringRules(),
        ledger.repository.listAllocationPlans(),
      ]);
      if (
        rules.some(
          (rule) =>
            rule.weekendPolicy === "salary_italy" && rule.matchesBookedTransaction(transaction),
        )
      ) {
        salaryAllocationPlanIds = plans
          .filter((plan) => plan.enabled && plan.trigger === "salary")
          .map((plan) => plan.id);
      }
    });
    return salaryAllocationPlanIds;
  };
  const updateManualMovement = (id: string, input: CreateManualTransactionInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await updateManualTransaction(ledger.repository, id, input);
    });

  const createTransferMovement = (input: CreateTransferInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await createTransfer(ledger.repository, input);
    });

  const cancelMovement = (id: string, isTransfer: boolean): Promise<void> =>
    mutateLedger(async (ledger) => {
      if (isTransfer) {
        await ledger.repository.cancelTransfer(id);
      } else {
        await ledger.repository.cancelTransaction(id);
      }
    });
  const trashMovement = (id: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await ledger.repository.trashTransaction(id);
    });
  const trashMovements = (ids: readonly string[]): Promise<void> =>
    mutateLedger(async (ledger) => {
      await ledger.repository.trashTransactions(ids);
    });
  const deleteUnusedAccount = (id: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await ledger.repository.deleteUnusedAccount(id);
    });
  const emptyAccount = async (accountId: string, pin?: string): Promise<void> => {
    if (appLockConfig && !(await verifyAppLock(pin ?? "", appLockConfig)))
      throw new Error("PIN o passphrase non corretti.");
    await mutateLedger(async (ledger) => {
      const accounts = await ledger.repository.listAccounts();
      if (accounts.some((account) => account.parentAccountId === accountId && !account.isArchived))
        throw new Error("Archivia prima tutti i sottoconti attivi.");
      const transactionIds = (await ledger.repository.listTransactions())
        .filter((transaction) => transaction.accountId === accountId)
        .map((transaction) => transaction.id);
      if (transactionIds.length === 0) return;
      await ledger.repository.trashTransactions(transactionIds);
    });
  };
  const previewResetFinancialData = () =>
    ledgerState.status === "ready"
      ? previewFinancialReset(ledgerState.ledger)
      : Promise.reject(new Error("Ledger non pronto"));
  const createResetBackup = async (passphrase: string): Promise<string> => {
    if (ledgerState.status !== "ready") throw new Error("Ledger non pronto");
    return createVerifiedResetBackup(ledgerState.ledger, passphrase, (archive, filename) => {
      const anchor = document.createElement("a");
      const bytes = new Uint8Array(archive);
      const url = URL.createObjectURL(
        new Blob([bytes.buffer as ArrayBuffer], { type: "application/octet-stream" }),
      );
      anchor.href = url;
      anchor.download = filename;
      anchor.click();
      URL.revokeObjectURL(url);
    });
  };
  const resetFinancialData = async (input: {
    readonly backupChecksumPrefix?: string;
    readonly pin?: string;
  }): Promise<void> => {
    const preview = await previewResetFinancialData();
    if (appLockConfig && !(await verifyAppLock(input.pin ?? "", appLockConfig))) {
      throw new Error("PIN o passphrase non corretti.");
    }
    await mutateLedger(async (ledger) => {
      await ledger.repository.resetFinancialData();
    });
    window.localStorage.removeItem("nexora.local-notifications.v1");
    writeFinancialResetReceipt({
      version: 1,
      occurredAt: new Date().toISOString(),
      storageKind: ledgerState.status === "ready" ? ledgerState.ledger.storageKind : "indexeddb",
      ...(input.backupChecksumPrefix === undefined
        ? {}
        : { backupChecksumPrefix: input.backupChecksumPrefix }),
      reset: preview,
    });
  };
  const restoreTrashedTransaction = (id: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await ledger.repository.restoreTransaction(id);
    });
  const purgeTrashedTransaction = (id: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await ledger.repository.purgeTrashedTransaction(id);
    });
  const purgeTrashedTransactions = (ids: readonly string[]): Promise<void> =>
    mutateLedger(async (ledger) => {
      await ledger.repository.purgeTrashedTransactions(ids);
    });
  const resetApplication = async (input: { readonly deleteCloud: boolean }) => {
    if (ledgerState.status !== "ready") throw new Error("Ledger non pronto");
    let cloud: typeof googleDriveSession.provider | undefined;
    if (input.deleteCloud) {
      if (googleDriveSession.config.enabled) {
        try {
          await googleDriveSession.connect();
          cloud = googleDriveSession.provider;
        } catch {
          // The local reset remains independent from a failed optional cloud authorization.
        }
      }
    }
    const report = await runTotalReset({
      deleteCloud: input.deleteCloud,
      resetLocal: () => resetLocalApp(ledgerState.ledger),
      ...(cloud === undefined ? {} : { cloud }),
    });
    if (report.local === "succeeded") {
      writeTotalResetReport(report);
      window.location.hash = "#overview";
      window.location.reload();
    }
    return report;
  };
  const commitImport = (input: Parameters<typeof commitMoneyManagerImport>[1]): Promise<void> =>
    mutateLedger(async (ledger) => {
      await commitMoneyManagerImport(ledger.repository, input);
    });
  const undoImport = (batchId: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await ledger.repository.undoImportBatch(batchId);
    });
  const exportCompleteJson = async (): Promise<Uint8Array> => {
    if (ledgerState.status !== "ready") throw new Error("Ledger non pronto");
    return encodePortableLedgerSnapshot(
      await capturePortableLedgerSnapshot(ledgerState.ledger.repository),
    );
  };
  const createRecurring = (input: RecurringRuleInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await createRecurringRule(ledger.repository, input);
    });
  const updateRecurring = (id: string, input: RecurringRuleInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await updateRecurringRule(ledger.repository, id, input);
    });
  const deleteRecurring = (id: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await ledger.repository.deleteRecurringRule(id);
    });
  const createAllocation = (input: AllocationPlanInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await createAllocationPlan(ledger.repository, input);
    });
  const updateAllocation = (id: string, input: AllocationPlanInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await updateAllocationPlan(ledger.repository, id, input);
    });
  const deleteAllocation = (id: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await deleteAllocationPlan(ledger.repository, id);
    });
  const createMonthlyBudget = (input: BudgetInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await createBudget(ledger.repository, input);
    });
  const updateMonthlyBudget = (id: string, input: BudgetInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await updateBudget(ledger.repository, id, input);
    });
  const removeMonthlyBudget = (id: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await deactivateBudget(ledger.repository, id);
    });
  const createLoanPosition = (input: LoanInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await createLoan(ledger.repository, input);
    });
  const updateLoanPosition = (id: string, input: LoanInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await updateLoan(ledger.repository, id, input);
    });
  const removeLoanPosition = (id: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await deleteLoan(ledger.repository, id);
    });
  const createInvestment = (input: InvestmentPositionInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await createInvestmentPosition(ledger.repository, input);
    });
  const updateInvestment = (id: string, input: InvestmentPositionInput): Promise<void> =>
    mutateLedger(async (ledger) => {
      await updateInvestmentPosition(ledger.repository, id, input);
    });
  const removeInvestment = (id: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await deleteInvestmentPosition(ledger.repository, id);
    });
  const saveJournal = (input: MonthlyJournalInput, existingId: string | undefined): Promise<void> =>
    mutateLedger(async (ledger) => {
      await saveMonthlyJournal(ledger.repository, input, existingId);
    });
  const removeJournal = (id: string): Promise<void> =>
    mutateLedger(async (ledger) => {
      await deleteMonthlyJournal(ledger.repository, id);
    });
  const executeAllocations = async (planIds: readonly string[], executionId: string) => {
    let receipt: Awaited<ReturnType<typeof executeConfirmedAllocationPlans>> | undefined;
    await mutateLedger(async (ledger) => {
      const [allPlans, recurringRules, transactions] = await Promise.all([
        ledger.repository.listAllocationPlans(),
        ledger.repository.listRecurringRules(),
        ledger.repository.listTransactions(),
      ]);
      const plans = allPlans.filter((plan) => planIds.includes(plan.id));
      const matchingSalary = transactions
        .filter((transaction) =>
          recurringRules.some(
            (rule) =>
              rule.weekendPolicy === "salary_italy" && rule.matchesBookedTransaction(transaction),
          ),
        )
        .sort((left, right) =>
          right.bookedDate.toString().localeCompare(left.bookedDate.toString()),
        )[0];
      const bookedDate =
        matchingSalary?.bookedDate.toString() ??
        new Intl.DateTimeFormat("sv-SE", {
          day: "2-digit",
          month: "2-digit",
          timeZone: "Europe/Rome",
          year: "numeric",
        }).format(new Date());
      receipt = await executeConfirmedAllocationPlans(
        ledger.repository,
        plans,
        LocalDate.parse(bookedDate),
        executionId,
      );
    });
    if (receipt === undefined) throw new Error("ledger_not_ready");
    return receipt;
  };

  return (
    <ErrorBoundary
      onError={(error) => {
        logger.error("app.error-boundary", {
          component: "error-boundary",
          status: "failed",
          errorName: classifyErrorName(error),
        });
      }}
    >
      {appLockConfig && isAppLocked ? (
        <AppLockScreen
          config={appLockConfig}
          onUnlock={() => setIsAppLocked(false)}
          {...(ledgerState.status === "ready"
            ? {
                onRecoveryReset: async () => {
                  await resetApplication({ deleteCloud: false });
                },
              }
            : {})}
        />
      ) : (
        <>
          <AppShell
            activeRoute={route}
            quickActions={quickActions}
            searchResults={
              ledgerState.status === "ready" ? buildGlobalSearchResults(ledgerState) : []
            }
          >
            {ledgerState.status === "ready" ? (
              route === "menu" ? (
                <section className="data-panel" aria-labelledby="menu-title">
                  <h1 id="menu-title">Menu</h1>
                  <div className="form-actions">
                    {quickActions.slice(1).map((action) => (
                      <button
                        className="text-action"
                        key={action.label}
                        onClick={action.onSelect}
                        type="button"
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                  <nav aria-label="Sezioni Menu">
                    <a href="#accounts">Conti</a> · <a href="#budgets">Budget</a> ·{" "}
                    <a href="#recurring">Ricorrenze</a> · <a href="#loans">Prestiti</a> ·{" "}
                    <a href="#investments">Investimenti</a> ·{" "}
                    <a href="#journal">Diario finanziario</a> · <a href="#categories">Categorie</a>{" "}
                    · <a href="#tags">Tag</a> · <a href="#imports">Importa</a> ·{" "}
                    <a href="#exports">Esporta</a> · <a href="#notifications">Notifiche</a> ·{" "}
                    <a href="#privacy-security">Privacy e sicurezza</a> ·{" "}
                    <a href="#settings">Impostazioni</a> · <a href="#profile">Profilo</a> ·{" "}
                    <a href="#backup">Backup</a>
                  </nav>
                </section>
              ) : route === "accounts" ? (
                <AccountsPage
                  activityByAccount={Object.fromEntries(
                    ledgerState.rawAccounts.map((account) => {
                      const transactions = ledgerState.rawTransactions.filter(
                        (transaction) => transaction.accountId === account.id,
                      );
                      return [
                        account.id,
                        {
                          transactions: transactions.length,
                          transfers: transactions.filter(
                            (transaction) => transaction.kind === "transfer",
                          ).length,
                        },
                      ];
                    }),
                  )}
                  model={ledgerState.accounts}
                  initialEditorOpen={window.location.hash === "#accounts?create"}
                  onCreate={createAccount}
                  onDeleteUnused={deleteUnusedAccount}
                  onEmpty={emptyAccount}
                  requiresEmptyPin={appLockConfig !== undefined}
                  onSetArchived={setAccountArchived}
                  onUpdate={updateAccount}
                />
              ) : route === "transactions" || route === "new-transaction" ? (
                <TransactionsPage
                  initialEditorOpen={route === "new-transaction"}
                  model={ledgerState.transactions}
                  standaloneEditor={route === "new-transaction"}
                  tags={ledgerState.tags}
                  onCancel={cancelMovement}
                  onTrash={trashMovement}
                  onTrashMany={trashMovements}
                  onCreateManual={createManualMovement}
                  onCreateTransfer={createTransferMovement}
                  onUpdateManual={updateManualMovement}
                  onExecuteSalaryAllocations={executeAllocations}
                />
              ) : route === "categories" ? (
                <CategoriesPage
                  categories={ledgerState.categories}
                  onCreate={createCategory}
                  onDeleteUnused={deleteUnusedCategory}
                  onInstallDefaults={installCategoryDefaults}
                  onMerge={mergeCategory}
                  onUpdate={updateCategory}
                />
              ) : route === "tags" ? (
                <TagsPage
                  tags={ledgerState.tags}
                  onCreate={createTag}
                  onDeleteUnused={deleteUnusedTag}
                  onMerge={mergeTag}
                  onRemoveGlobally={removeTagGlobally}
                  onUpdate={updateTag}
                />
              ) : route === "imports" ? (
                <Suspense
                  fallback={
                    <section
                      aria-live="polite"
                      className="ledger-state-card is-loading"
                      role="status"
                    >
                      Preparazione dell’anteprima XLSX…
                    </section>
                  }
                >
                  <ImportsPage
                    accounts={ledgerState.rawAccounts}
                    categories={ledgerState.categories}
                    transactions={ledgerState.rawTransactions}
                    trashedTransactions={ledgerState.trashedTransactions}
                    onCommit={commitImport}
                    onUndo={undoImport}
                    batches={ledgerState.importBatches}
                  />
                </Suspense>
              ) : route === "budgets" ? (
                <BudgetsPage
                  budgets={ledgerState.budgets}
                  categories={ledgerState.categories}
                  onCreate={createMonthlyBudget}
                  onDelete={removeMonthlyBudget}
                  onUpdate={updateMonthlyBudget}
                  financialMonthStartDay={financialMonthStartDay}
                  transactions={ledgerState.rawTransactions}
                  transactionSplits={ledgerState.transactionSplits}
                />
              ) : route === "loans" ? (
                <LoansPage
                  accounts={ledgerState.rawAccounts}
                  loans={ledgerState.loans}
                  onCreate={createLoanPosition}
                  onDelete={removeLoanPosition}
                  onUpdate={updateLoanPosition}
                />
              ) : route === "investments" ? (
                <InvestmentsPage
                  accounts={ledgerState.rawAccounts}
                  onCreate={createInvestment}
                  onDelete={removeInvestment}
                  onUpdate={updateInvestment}
                  positions={ledgerState.investmentPositions}
                />
              ) : route === "recurring" ? (
                <RecurringPage
                  accounts={ledgerState.rawAccounts}
                  allocationPlans={ledgerState.allocationPlans}
                  categories={ledgerState.categories}
                  onCreateAllocation={createAllocation}
                  onDeleteAllocation={deleteAllocation}
                  onExecuteAllocations={executeAllocations}
                  onUpdateAllocation={updateAllocation}
                  rules={ledgerState.recurringRules}
                  onCreate={createRecurring}
                  onUpdate={updateRecurring}
                  onDelete={deleteRecurring}
                />
              ) : route === "exports" ? (
                <ExportsPage
                  accounts={ledgerState.rawAccounts}
                  categories={ledgerState.categories}
                  onExportCompleteJson={exportCompleteJson}
                  transactions={ledgerState.rawTransactions}
                />
              ) : route === "backup" ? (
                <BackupPage ledger={ledgerState.ledger} />
              ) : route === "journal" ? (
                <JournalPage
                  investments={ledgerState.investmentPositions}
                  journals={ledgerState.monthlyJournals}
                  onDelete={removeJournal}
                  onSave={saveJournal}
                  transactions={ledgerState.rawTransactions}
                  financialMonthStartDay={financialMonthStartDay}
                />
              ) : route === "analytics" ? (
                <AnalyticsPage
                  categories={ledgerState.categories}
                  transactions={ledgerState.rawTransactions}
                  transactionSplits={ledgerState.transactionSplits}
                  financialMonthStartDay={financialMonthStartDay}
                />
              ) : route === "notifications" ? (
                <NotificationsPage
                  accounts={ledgerState.rawAccounts}
                  budgets={ledgerState.budgets}
                  categories={ledgerState.categories}
                  loans={ledgerState.loans}
                  recurringRules={ledgerState.recurringRules}
                  transactions={ledgerState.rawTransactions}
                  transactionSplits={ledgerState.transactionSplits}
                  financialMonthStartDay={financialMonthStartDay}
                />
              ) : route === "profile" ? (
                <ProfilePage />
              ) : route === "settings" ? (
                <SettingsPage
                  onResetFinancialData={resetFinancialData}
                  onCreateResetBackup={createResetBackup}
                  requiresResetPin={appLockConfig !== undefined}
                  onPreviewFinancialReset={previewResetFinancialData}
                  onResetApplication={resetApplication}
                  onFinancialMonthStartDayChange={setFinancialMonthStartDay}
                  onRestoreTransaction={restoreTrashedTransaction}
                  onPurgeTransaction={purgeTrashedTransaction}
                  onPurgeTransactions={purgeTrashedTransactions}
                  trashedTransactions={ledgerState.trashedTransactions}
                />
              ) : route === "privacy-security" ? (
                <PrivacySecurityPage
                  ledger={ledgerState.ledger}
                  lockConfig={appLockConfig}
                  onLockConfigChanged={(config) => {
                    setAppLockConfig(config);
                    setIsAppLocked(false);
                  }}
                  onManualLock={() => setIsAppLocked(true)}
                />
              ) : (
                <Dashboard
                  hasSeedFeedback={hasSeedFeedback}
                  isSeeding={isSeeding}
                  model={ledgerState.dashboard}
                  source={ledgerState.dashboardData}
                  selectedPeriod={homePeriod}
                  onPeriodChange={setHomePeriod}
                  chartMode={homeChartMode}
                  onChartModeChange={setHomeChartMode}
                  financialLedgerStatus={ledgerState.financialLedgerStatus}
                  demoSeedAllowed={ledgerState.demoSeedAllowed}
                  demoError={demoError}
                  {...(totalResetReport === undefined ? {} : { totalResetReport })}
                  onAddDemoData={() => void addDemoData()}
                />
              )
            ) : (
              <PersistenceState
                diagnostics={startupDiagnostics?.()}
                progress={startupProgress}
                state={ledgerState}
              />
            )}
          </AppShell>
        </>
      )}
    </ErrorBoundary>
  );
}

const quickActions: readonly QuickAction[] = [
  {
    label: "Aggiungi nuovo movimento",
    description: "Entrata, uscita o trasferimento",
    icon: "transactions",
    onSelect: () => {
      navigateToHash("#new-transaction");
    },
  },
  {
    label: "Nuovo conto",
    icon: "accounts",
    onSelect: () => {
      navigateToHash("#accounts?create");
    },
  },
  {
    label: "Nuovo budget",
    description: "Limite mensile di spesa",
    icon: "budget",
    onSelect: () => {
      navigateToHash("#budgets");
    },
  },
  {
    label: "Diario finanziario",
    description: "Nota e obiettivo mensile",
    icon: "overview",
    onSelect: () => {
      navigateToHash("#journal");
    },
  },
  {
    label: "Nuovo prestito",
    icon: "accounts",
    onSelect: () => {
      navigateToHash("#loans");
    },
  },
  {
    label: "Nuovo investimento",
    icon: "overview",
    onSelect: () => {
      navigateToHash("#investments");
    },
  },
];

function navigateToHash(hash: string) {
  window.history.pushState(null, "", hash);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

function PersistenceState({
  diagnostics,
  progress,
  state,
}: {
  readonly diagnostics: StartupDiagnosticsContext | undefined;
  readonly progress: StartupProgressEvent | undefined;
  readonly state: Exclude<LedgerState, ReadyLedgerState>;
}) {
  if (state.status === "loading") {
    return <StartupLoadingScreen progress={progress} />;
  }

  if (
    diagnostics?.failureDetail?.phase === "read-model" ||
    diagnostics?.failureDetail?.phase === "ui-model"
  ) {
    return (
      <section aria-live="polite" className="startup-recovery" role="alert">
        <h1>L’archivio è stato aperto, ma i dati non sono ancora visualizzabili.</h1>
        <p>
          I tuoi dati locali non sono stati modificati. Puoi riprovare o esportare la diagnostica.
        </p>
        <div className="startup-recovery__actions">
          <button onClick={() => window.location.reload()} type="button">
            Riprova
          </button>
          <button onClick={() => downloadStartupDiagnostics(diagnostics, progress)} type="button">
            Esporta diagnostica
          </button>
        </div>
      </section>
    );
  }

  return (
    <StartupRecoveryScreen
      onExportDiagnostics={() => downloadStartupDiagnostics(diagnostics, progress)}
      recoveryArchives={
        state.error instanceof StartupRecoveryRequiredError
          ? selectableRecoveryArchives(state.error.archives)
          : selectableDiagnosticRecoveryArchives(diagnostics)
      }
      onOpenSafeCopy={(storageKind) => {
        writeRecoverySelection(storageKind);
        window.location.reload();
      }}
      onRetry={() => window.location.reload()}
    />
  );
}

function selectableDiagnosticRecoveryArchives(
  diagnostics: StartupDiagnosticsContext | undefined,
): readonly StorageArchiveInspection[] | undefined {
  const archives = diagnostics?.archives.filter(
    (archive) => archive.available && archive.state === "present",
  );
  return archives !== undefined && archives.length > 1 ? archives : undefined;
}

function downloadStartupDiagnostics(
  diagnostics: StartupDiagnosticsContext | undefined,
  progress: StartupProgressEvent | undefined,
): void {
  const report = serializeStartupDiagnostics(
    createStartupDiagnostics({
      appVersion: import.meta.env.VITE_APP_VERSION,
      buildId: import.meta.env.VITE_APP_VERSION,
      archives: diagnostics?.archives ?? [],
      errorCode: diagnostics?.errorCode ?? "NX-START-001",
      ...(diagnostics?.failureCategory === undefined
        ? {}
        : { failureCategory: diagnostics.failureCategory }),
      ...(diagnostics?.failureDetail === undefined
        ? {}
        : {
            errorName: diagnostics.failureDetail.errorName,
            safeMessage: diagnostics.failureDetail.safeMessage,
            phase: diagnostics.failureDetail.phase,
          }),
      ...(progress?.phase === undefined ? {} : { phase: progress.phase }),
      ...(diagnostics?.selectedBackend === undefined
        ? {}
        : { selectedBackend: diagnostics.selectedBackend }),
    }),
  );
  const anchor = document.createElement("a");
  anchor.href = URL.createObjectURL(new Blob([report], { type: "application/json" }));
  anchor.download = "nexora-startup-diagnostics.json";
  anchor.click();
  URL.revokeObjectURL(anchor.href);
}

function useAppRoute():
  | "menu"
  | "accounts"
  | "overview"
  | "transactions"
  | "categories"
  | "tags"
  | "imports"
  | "budgets"
  | "loans"
  | "investments"
  | "recurring"
  | "exports"
  | "backup"
  | "journal"
  | "analytics"
  | "profile"
  | "settings"
  | "notifications"
  | "privacy-security"
  | "new-transaction" {
  const [route, setRoute] = useState<
    | "menu"
    | "accounts"
    | "overview"
    | "transactions"
    | "categories"
    | "tags"
    | "imports"
    | "budgets"
    | "loans"
    | "investments"
    | "recurring"
    | "exports"
    | "backup"
    | "journal"
    | "analytics"
    | "profile"
    | "settings"
    | "notifications"
    | "privacy-security"
    | "new-transaction"
  >(readAppRoute);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(readAppRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return route;
}

function readAppRoute():
  | "menu"
  | "accounts"
  | "overview"
  | "transactions"
  | "categories"
  | "tags"
  | "imports"
  | "budgets"
  | "loans"
  | "investments"
  | "recurring"
  | "exports"
  | "backup"
  | "journal"
  | "analytics"
  | "profile"
  | "settings"
  | "notifications"
  | "privacy-security"
  | "new-transaction" {
  if (window.location.hash === "#menu") return "menu";
  if (window.location.hash === "#accounts" || window.location.hash === "#accounts?create") {
    return "accounts";
  }
  if (window.location.hash === "#transactions") {
    return "transactions";
  }
  if (window.location.hash === "#categories") return "categories";
  if (window.location.hash === "#tags") return "tags";
  if (window.location.hash === "#imports") return "imports";
  if (window.location.hash === "#budgets") return "budgets";
  if (window.location.hash === "#loans") return "loans";
  if (window.location.hash === "#investments") return "investments";
  if (window.location.hash === "#recurring") return "recurring";
  if (window.location.hash === "#exports") return "exports";
  if (window.location.hash === "#backup") return "backup";
  if (window.location.hash === "#journal") return "journal";
  if (window.location.hash === "#analytics") return "analytics";
  if (window.location.hash === "#profile") return "profile";
  if (window.location.hash === "#settings") return "settings";
  if (window.location.hash === "#notifications") return "notifications";
  if (window.location.hash === "#privacy-security") return "privacy-security";
  if (window.location.hash === "#new-transaction") return "new-transaction";
  return "overview";
}

function buildGlobalSearchResults(state: ReadyLedgerState): readonly GlobalSearchResult[] {
  return [
    ...state.accounts.accounts.map((account) => ({
      id: `account-${account.id}`,
      href: "./#accounts",
      label: account.name,
      detail: `Conto · ${account.typeLabel}`,
    })),
    ...state.categories.map((category) => ({
      id: `category-${category.id}`,
      href: "./#categories",
      label: category.name,
      detail: category.isArchived ? "Categoria archiviata" : "Categoria",
    })),
    ...state.tags.map((tag) => ({
      id: `tag-${tag.id}`,
      href: "./#tags",
      label: tag.name,
      detail: tag.isArchived ? "Tag archiviato" : "Tag",
    })),
    ...state.transactions.items.map((transaction) => ({
      id: `transaction-${transaction.id}`,
      href: "./#transactions",
      label: transaction.title,
      detail: [
        transaction.kindLabel,
        transaction.accountLabel,
        transaction.categoryLabel,
        transaction.payee,
        transaction.description,
      ]
        .filter((value): value is string => value !== undefined && value.trim() !== "")
        .join(" · "),
    })),
    ...state.loans.map((loan) => ({
      id: `loan-${loan.id}`,
      href: "./#loans",
      label: loan.lender,
      detail: "Prestito",
    })),
    ...state.investmentPositions.map((position) => ({
      id: `investment-${position.id}`,
      href: "./#investments",
      label: position.name,
      detail: position.symbol === undefined ? "Investimento" : `Investimento · ${position.symbol}`,
    })),
  ];
}
