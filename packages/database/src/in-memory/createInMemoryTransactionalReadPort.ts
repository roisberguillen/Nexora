import {
  createTransactionalReadPort,
  type LedgerCollection,
  type NeutralTransactionalReadPort,
} from "../../../ledger-contracts/src";
import type { InMemoryLedgerRepository } from "./InMemoryLedgerRepository";

export function createInMemoryTransactionalReadPort(
  repository: InMemoryLedgerRepository,
  ledgerIdentity: string,
): NeutralTransactionalReadPort {
  let readSequence = 0;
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
          readIdentity: `${ledgerIdentity}:read:${++readSequence}`,
          historicalDataProvided: true,
          transactionalEvidence: "backend-transaction-complete",
        },
      };
    },
  });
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
