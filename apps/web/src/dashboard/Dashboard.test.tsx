import { render, screen } from "@testing-library/react";
import { Account, InvestmentPosition, Loan, LocalDate, Money } from "@nexora/domain";
import { describe, expect, it } from "vitest";

import { Dashboard } from "./Dashboard";
import { buildDashboardViewModel } from "./buildDashboardViewModel";
import { barSize } from "./trendBar";

describe("Dashboard trend bars", () => {
  it.each([
    [0n, 100n, 0],
    [100n, 0n, 100],
    [0n, 0n, 0],
    [50n, 100n, 50],
  ])("uses no quantitative height for zero values", (current, previous, expected) => {
    expect(barSize(current, previous)).toBe(expected);
  });
});

describe("Dashboard separate debt and investment summary", () => {
  it("shows unavailable values and all six modules for an unverified ledger", () => {
    const model = buildDashboardViewModel({
      accounts: [],
      categories: [],
      transactions: [],
      transfers: [],
    });
    render(
      <Dashboard
        hasSeedFeedback={false}
        isSeeding={false}
        model={model}
        financialLedgerStatus="unknown"
        onAddDemoData={() => undefined}
      />,
    );
    expect(screen.getByRole("heading", { name: "Dati finanziari non verificabili" })).toBeVisible();
    expect(screen.queryByText(/0,00/)).not.toBeInTheDocument();
    for (const name of [
      "Budget",
      "Prossime uscite",
      "Debiti",
      "Investimenti",
      "Movimenti recenti",
      "Conti",
    ]) {
      expect(screen.getByRole("heading", { name })).toBeVisible();
    }
    expect(
      screen.queryByRole("button", { name: "Carica dati dimostrativi" }),
    ).not.toBeInTheDocument();
  });
  it("shows the ordinary modules and verified zeros for a confirmed empty ledger", () => {
    const model = buildDashboardViewModel({
      accounts: [],
      categories: [],
      transactions: [],
      transfers: [],
    });
    render(
      <Dashboard
        hasSeedFeedback={false}
        isSeeding={false}
        model={model}
        financialLedgerStatus="empty"
        onAddDemoData={() => undefined}
      />,
    );
    expect(
      screen.getByRole("heading", { name: "Il ledger è pronto per i primi dati" }),
    ).toBeVisible();
    expect(screen.getByText("Dati finanziari verificati")).toBeVisible();
    expect(screen.getByRole("region", { name: "Riepilogo finanziario" })).toHaveTextContent("0,00");
    expect(screen.getByRole("region", { name: "Budget" })).toBeVisible();
    expect(screen.getByRole("complementary", { name: "Conti" })).toBeVisible();
  });
  it("mantiene ordine, moduli e nomi accessibili nella Home ordinaria", () => {
    const account = Account.create({
      id: "cash",
      name: "Conto",
      type: "checking",
      currency: "EUR",
    });
    const model = buildDashboardViewModel(
      { accounts: [account], categories: [], transactions: [], transfers: [] },
      "EUR",
      new Date("2026-09-05T10:00:00+02:00"),
    );
    render(
      <Dashboard
        hasSeedFeedback={false}
        financialLedgerStatus="non-empty"
        isSeeding={false}
        model={model}
        onAddDemoData={() => undefined}
      />,
    );
    const kpis = screen.getByRole("region", { name: "Riepilogo finanziario" });
    expect(kpis).toHaveTextContent(/Entrate del periodo.*Uscite del periodo.*Risparmi del periodo/);
    expect(screen.getByRole("region", { name: "Andamento spese" })).toBeVisible();
    for (const name of [
      "Budget",
      "Prossime uscite",
      "Debiti",
      "Investimenti",
      "Movimenti recenti",
    ]) {
      expect(screen.getByRole("region", { name })).toBeVisible();
    }
    expect(screen.getByRole("region", { name: "Debiti" })).toHaveTextContent("0,00");
    expect(screen.getByRole("region", { name: "Investimenti" })).toHaveTextContent("0,00");
    expect(screen.getByRole("complementary", { name: "Conti" })).toHaveTextContent(
      "Disponibilità attuale",
    );
    expect(screen.getByText("Nessun movimento recente.")).toBeVisible();
    expect(screen.getByRole("link", { name: "Vedi tutti i movimenti" })).toHaveAttribute(
      "href",
      "#transactions",
    );
  });

  it("mostra lo stato conti vuoto nella Home ordinaria", () => {
    const model = buildDashboardViewModel(
      { accounts: [], categories: [], transactions: [], transfers: [] },
      "EUR",
      new Date("2026-09-05T10:00:00+02:00"),
    );
    const ordinaryModel = { ...model, counts: { ...model.counts, transactions: 1 } };
    render(
      <Dashboard
        hasSeedFeedback={false}
        financialLedgerStatus="non-empty"
        isSeeding={false}
        model={ordinaryModel}
        onAddDemoData={() => undefined}
      />,
    );
    expect(screen.getByText("Nessun conto da mostrare.")).toBeVisible();
  });
  it("renders compatible loan and investment values outside primary KPIs", () => {
    const account = Account.create({
      id: "cash",
      name: "Conto",
      type: "checking",
      currency: "EUR",
    });
    const investmentAccount = Account.create({
      id: "investment",
      name: "Conto investimenti",
      type: "investment",
      currency: "EUR",
    });
    const model = buildDashboardViewModel(
      {
        accounts: [account, investmentAccount],
        categories: [],
        transactions: [],
        transfers: [],
        loans: [
          Loan.create({
            id: "loan",
            accountId: "loan-account",
            lender: "Finanziaria test",
            installment: Money.fromMinor(17_200n, "EUR"),
            remainingPrincipal: Money.fromMinor(482_800n, "EUR"),
          }),
        ],
        investmentPositions: [
          InvestmentPosition.create({
            id: "position",
            accountId: investmentAccount.id,
            name: "ETF Nasdaq",
            costBasis: Money.fromMinor(106_000n, "EUR"),
            currentValue: Money.fromMinor(120_000n, "EUR"),
            valuationDate: LocalDate.parse("2026-09-05"),
          }),
        ],
      },
      "EUR",
      new Date("2026-09-05T10:00:00+02:00"),
    );
    render(
      <Dashboard
        hasSeedFeedback={false}
        financialLedgerStatus="non-empty"
        isSeeding={false}
        model={model}
        onAddDemoData={() => undefined}
      />,
    );
    expect(screen.getByRole("region", { name: "Debiti" })).toHaveTextContent("Debiti");
    expect(screen.getByText("Capitale residuo prestiti")).toBeVisible();
    expect(screen.getByText("4.828,00 €")).toBeVisible();
    expect(screen.getByRole("region", { name: "Investimenti" })).toHaveTextContent("1.200,00");
    expect(screen.getByRole("region", { name: "Investimenti" })).toHaveTextContent(
      "Rendimento investimenti",
    );
    expect(screen.getByRole("region", { name: "Investimenti" })).toHaveTextContent("+140,00");
    expect(screen.getByRole("region", { name: "Investimenti" })).toHaveTextContent("13,20%");
    expect(screen.getByRole("link", { name: "Vedi prestiti" })).toHaveAttribute("href", "#loans");
    expect(screen.getByRole("link", { name: "Vedi investimenti" })).toHaveAttribute(
      "href",
      "#investments",
    );
  });
});
