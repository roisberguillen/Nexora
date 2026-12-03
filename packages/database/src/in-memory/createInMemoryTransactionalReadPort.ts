import {
  createTransactionalReadPort,
  type LedgerCollection,
  type NeutralTransactionalReadPort,
} from "@nexora/ledger-contracts";
import type { InMemoryLedgerRepository } from "./InMemoryLedgerRepository";

const ledgerReadSequences = new Map<string, number>();

export function createInMemoryTransactionalReadPort(
  repository: InMemoryLedgerRepository,
  ledgerIdentity: string,
): NeutralTransactionalReadPort {
  return createTransactionalReadPort({
    readAtomically: async (collections: readonly LedgerCollection[]) => {
      const batch = Object.fromEntries(
        collections.map((collection) => [collection, readCollection(repository, collection)]),
      );
      return {
        batch,
        evidence: {
          backend: "in-memory",
          ledgerIdentity,
          readIdentity: `${ledgerIdentity}:read:${nextReadSequence(ledgerIdentity)}`,
          historicalDataProvided: true,
          transactionalEvidence: "backend-transaction-complete",
        },
      };
    },
  });
}

function nextReadSequence(ledgerIdentity: string): number {
  const next = (ledgerReadSequences.get(ledgerIdentity) ?? 0) + 1;
  ledgerReadSequences.set(ledgerIdentity, next);
  return next;
}

function readCollection(
  repository: InMemoryLedgerRepository,
  collection: LedgerCollection,
): readonly unknown[] {
  switch (collection) {
    case "accounts":
      return [...repository.listAccountsSync()];
    case "transactions":
      return [...repository.listTransactionsSync()];
    case "transfers":
      return [...repository.listTransfersSync()];
    case "transactionSplits":
      return [...repository.listAllTransactionSplitsSync()];
    case "categories":
      return [...repository.listCategoriesSync()];
    case "investmentPositions":
      return [...repository.listInvestmentPositionsSync()];
    case "budgets":
      return [...repository.listBudgetsSync()];
    case "loans":
      return [...repository.listLoansSync()];
    case "recurringRules":
      return [...repository.listRecurringRulesSync()];
  }
}
