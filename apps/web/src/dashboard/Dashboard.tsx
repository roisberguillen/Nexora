import { DEFAULT_LOCALE } from "@nexora/config";
import { FinancialAmount, formatMinorUnits, formatPercentage, MetricCard } from "@nexora/ui";
import type { DashboardActivityItem, DashboardViewModel } from "./buildDashboardViewModel";
import type { TotalResetReport } from "../reset/totalReset";
import { barSize } from "./trendBar";
import type { FinancialLedgerStatus } from "../appModels";
import { useState } from "react";
import { buildDashboardViewModel, type DashboardLedgerData } from "./buildDashboardViewModel";
import { PeriodSelector } from "./PeriodSelector";
import { ExpenseChart } from "./ExpenseChart";

interface DashboardProps {
  readonly hasSeedFeedback: boolean;
  readonly isSeeding: boolean;
  readonly model: DashboardViewModel;
  readonly financialLedgerStatus: FinancialLedgerStatus;
  readonly demoSeedAllowed?: boolean;
  readonly demoError?: string | undefined;
  readonly source?: DashboardLedgerData;
  readonly selectedPeriod?: string | undefined;
  readonly onPeriodChange?: ((period: string) => void) | undefined;
  readonly chartMode?: "barre" | "torta" | undefined;
  readonly onChartModeChange?: ((mode: "barre" | "torta") => void) | undefined;
  readonly onAddDemoData: () => void;
  readonly totalResetReport?: TotalResetReport;
}
export function Dashboard({
  hasSeedFeedback,
  isSeeding,
  model: initialModel,
  financialLedgerStatus,
  demoSeedAllowed = false,
  demoError,
  source,
  selectedPeriod,
  onPeriodChange,
  chartMode,
  onChartModeChange,
  onAddDemoData,
  totalResetReport,
}: DashboardProps) {
  const [localPeriod, setLocalPeriod] = useState(initialModel.period);
  const period = selectedPeriod ?? localPeriod;
  const setPeriod = (value: string) => {
    setLocalPeriod(value);
    onPeriodChange?.(value);
  };
  const model = source
    ? buildDashboardViewModel({ ...source, selectedPeriod: period })
    : initialModel;
  const primaryPeriodLabel = new Intl.DateTimeFormat("it-IT", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${model.period}-01T00:00:00.000Z`));
  return (
    <div id="overview" className="dashboard-page">
      <header className="dashboard-heading">
        <div>
          <p className="eyebrow">{model.periodLabel}</p>
          <h1>Panoramica finanziaria</h1>
        </div>
        {financialLedgerStatus !== "unknown" ? (
          <span
            className={`month-status is-${model.monthStatus.toLowerCase().replaceAll(" ", "-")}`}
          >
            {model.monthStatus}
          </span>
        ) : null}
      </header>
      {demoError ? (
        <p role="alert" className="dashboard-feedback">
          {demoError}
        </p>
      ) : null}
      <PeriodSelector
        period={model.period}
        label={primaryPeriodLabel}
        startDay={source?.financialMonthStartDay ?? 1}
        onChange={setPeriod}
      />
      {(source?.financialMonthStartDay ?? 1) !== 1 ? <p>{model.periodLabel}</p> : null}
      {totalResetReport ? (
        <p
          className="dashboard-feedback"
          data-feedback={totalResetReport.local === "succeeded" ? "success" : "error"}
          role="status"
        >
          Ripristino locale {totalResetReport.local === "succeeded" ? "riuscito" : "non riuscito"}.
        </p>
      ) : null}
      {financialLedgerStatus === "unknown" ? (
        <UnavailableDashboard />
      ) : (
        <>
          {financialLedgerStatus === "empty" ? (
            <EmptyDashboard
              isSeeding={isSeeding}
              onAddDemoData={onAddDemoData}
              demoSeedAllowed={demoSeedAllowed}
            />
          ) : null}
          {hasSeedFeedback ? (
            <p className="dashboard-feedback" role="status">
              Dataset dimostrativo salvato nel dispositivo.
            </p>
          ) : null}
          <section aria-label="Riepilogo finanziario" className="home-kpi-grid">
            <MetricCard
              amountMinor={model.income.amountMinor}
              currency={model.income.currency}
              label="Entrate del periodo"
              supportingText="Include movimenti previsti, contabilizzati e riconciliati pertinenti."
              tone="positive"
            />
            <MetricCard
              amountMinor={model.expense.amountMinor}
              currency={model.expense.currency}
              label="Uscite del periodo"
              supportingText="Include movimenti previsti, contabilizzati e riconciliati pertinenti."
              tone="negative"
            />
            <div className="home-savings">
              <MetricCard
                amountMinor={model.savings.amountMinor}
                currency={model.savings.currency}
                label="Risparmi del periodo"
                supportingText="Differenza tra Entrate e Uscite del periodo."
                tone={model.savings.amountMinor < 0n ? "negative" : "positive"}
              />
              <p className="home-savings-rate">
                {model.savingRatePercent === undefined
                  ? "Tasso non disponibile senza entrate"
                  : `Tasso di risparmio ${formatPercentage(model.savingRatePercent)}`}
              </p>
            </div>
          </section>
          <ExpenseChart model={model} value={chartMode} onChange={onChartModeChange} />
          <section aria-labelledby="trend-title" className="dashboard-analytics-grid">
            <div className="data-panel">
              <PanelHeading
                id="trend-title"
                eyebrow="Confronto"
                title="Andamento spese"
                meta={
                  model.expenseTrend.differencePercent === undefined
                    ? "Base non disponibile"
                    : `${formatPercentage(Math.abs(model.expenseTrend.differencePercent))}`
                }
              />
              <p className="trend-copy">{trendText(model)}</p>
              <div
                className="trend-bars"
                aria-label="Confronto spese mese corrente e precedente"
                role="img"
              >
                <span
                  className={model.expenseTrend.current.amountMinor === 0n ? "is-zero" : undefined}
                  style={
                    {
                      "--bar-size": `${barSize(model.expenseTrend.current.amountMinor, model.expenseTrend.previous.amountMinor)}%`,
                    } as React.CSSProperties
                  }
                >
                  <small>{model.periodLabel}</small>
                </span>
                <span
                  className={model.expenseTrend.previous.amountMinor === 0n ? "is-zero" : undefined}
                  style={
                    {
                      "--bar-size": `${barSize(model.expenseTrend.previous.amountMinor, model.expenseTrend.current.amountMinor)}%`,
                    } as React.CSSProperties
                  }
                >
                  <small>Mese scorso</small>
                </span>
              </div>
            </div>
            <div className="data-panel">
              <PanelHeading eyebrow="Dove spendi" title="Spese principali" meta="Top 3 + Altre" />
              {model.topExpenseCategories.length ? (
                <ul className="dashboard-compact-list">
                  {model.topExpenseCategories.map((item) => (
                    <li key={item.id}>
                      <span>{item.label}</span>
                      <strong>
                        <FinancialAmount
                          amountMinor={item.amount.amountMinor}
                          currency={item.amount.currency}
                          tone="negative"
                        />
                        <small>{formatPercentage(item.percentageOfExpenses)}</small>
                      </strong>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="dashboard-muted">Nessuna spesa contabilizzata nel mese.</p>
              )}
            </div>
          </section>
          <div className="home-modules-grid">
            <section aria-labelledby="budget-title" className="data-panel dashboard-budget-panel">
              <PanelHeading
                id="budget-title"
                eyebrow="Piano mensile"
                title="Budget"
                meta={`${model.budget.activeCount} attivi`}
              />
              {model.budget.activeCount ? (
                <div className="dashboard-budget-content">
                  <p className="dashboard-budget-status">
                    {model.budget.attentionCount
                      ? `${model.budget.attentionCount} richiede attenzione`
                      : "Tutti i budget sono in linea"}
                  </p>
                  {model.budget.criticalCategories.length ? (
                    <ul className="dashboard-compact-list">
                      {model.budget.criticalCategories.map((item) => (
                        <li key={item.id}>
                          <span>{item.label}</span>
                          <strong>
                            {formatPercentage(item.percentage)} · {item.status}
                          </strong>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="dashboard-muted">Nessuna categoria oltre soglia.</p>
                  )}
                  <a className="text-action" href="#budgets">
                    Vedi budget
                  </a>
                </div>
              ) : (
                <div className="dashboard-budget-content">
                  <p className="dashboard-muted">Budget non configurato.</p>
                  <a className="text-action" href="#budgets">
                    Configura budget
                  </a>
                </div>
              )}
            </section>
            <section aria-labelledby="upcoming-title" className="data-panel">
              <PanelHeading
                id="upcoming-title"
                eyebrow="Previsioni registrate"
                title="Prossime uscite"
                meta={`${model.upcomingExpenses.length}`}
              />
              {model.upcomingExpenses.length ? (
                <ul className="dashboard-compact-list upcoming-list">
                  {model.upcomingExpenses.map((item) => (
                    <li key={item.id}>
                      <span>
                        <strong>{item.name}</strong>
                        <small>
                          {formatLocalDate(item.expectedDate)} · tra {item.daysUntil} giorni
                        </small>
                      </span>
                      <FinancialAmount
                        amountMinor={item.amount.amountMinor}
                        currency={item.amount.currency}
                        tone="negative"
                      />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="dashboard-muted">
                  Nessuna ricorrenza in scadenza. Le uscite derivano solo da ricorrenze attive.
                </p>
              )}
            </section>
            <section aria-labelledby="loans-title" className="data-panel home-position">
              <PanelHeading
                id="loans-title"
                eyebrow="Posizioni separate"
                title="Debiti"
                meta="Fuori dai KPI"
              />
              <p>Capitale residuo prestiti</p>
              <FinancialAmount
                amountMinor={model.loanBalance.amountMinor}
                currency={model.loanBalance.currency}
              />
              <a className="text-action" href="#loans">
                Vedi prestiti
              </a>
            </section>
            <section aria-labelledby="investments-title" className="data-panel home-position">
              <PanelHeading
                id="investments-title"
                eyebrow="Posizioni separate"
                title="Investimenti"
                meta="Fuori dai KPI"
              />
              <p>Valore corrente investimenti</p>
              <FinancialAmount
                amountMinor={model.investmentValue.amountMinor}
                currency={model.investmentValue.currency}
              />
              <p>Rendimento investimenti</p>
              <strong>
                <FinancialAmount
                  amountMinor={model.investmentGainLoss.amountMinor}
                  currency={model.investmentGainLoss.currency}
                  showPositiveSign={model.investmentGainLoss.amountMinor > 0n}
                  tone={model.investmentGainLoss.amountMinor < 0n ? "negative" : "positive"}
                />
                {model.investmentGainLossPercent === undefined
                  ? null
                  : ` (${formatPercentage(model.investmentGainLossPercent, 2, 2)})`}
              </strong>
              <a className="text-action" href="#investments">
                Vedi investimenti
              </a>
            </section>
            <RecentActivity activity={model.activity} />
            <AccountOverview model={model} />
          </div>
        </>
      )}
    </div>
  );
}
function UnavailableDashboard() {
  const modules = [
    ["Budget", "#budgets"],
    ["Prossime uscite", "#recurring"],
    ["Debiti", "#loans"],
    ["Investimenti", "#investments"],
    ["Movimenti recenti", "#transactions"],
    ["Conti", "#accounts"],
  ] as const;
  return (
    <>
      <section className="empty-dashboard" aria-labelledby="home-unavailable-title">
        <div>
          <h2 id="home-unavailable-title">Dati finanziari non verificabili</h2>
          <p role="status">
            Non è possibile confermare che tutti i dati finanziari siano disponibili. Gli importi
            non verificabili non sono mostrati come zero.
          </p>
        </div>
      </section>
      <section aria-label="Riepilogo finanziario" className="home-kpi-grid">
        {["Entrate del periodo", "Uscite del periodo", "Risparmi del periodo"].map((label) => (
          <div className="data-panel dashboard-muted" key={label}>
            <h2>{label}</h2>
            <p>Non disponibile</p>
          </div>
        ))}
      </section>
      <section aria-label="Grafici" className="data-panel dashboard-muted">
        <h2>Grafici</h2>
        <p>Non disponibile</p>
      </section>
      <div className="home-modules-grid">
        {modules.map(([title, href]) => (
          <section className="data-panel" key={title}>
            <div className="panel-heading">
              <h2>{title}</h2>
            </div>
            <p className="dashboard-muted">Non disponibile</p>
            <a className="text-action" href={href}>
              Apri {title.toLocaleLowerCase(DEFAULT_LOCALE)}
            </a>
          </section>
        ))}
      </div>
    </>
  );
}
function PanelHeading({
  id,
  eyebrow,
  title,
  meta,
}: {
  readonly id?: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly meta: string;
}) {
  return (
    <div className="panel-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      <span className="panel-meta">{meta}</span>
    </div>
  );
}
function RecentActivity({ activity }: { readonly activity: readonly DashboardActivityItem[] }) {
  return (
    <section aria-labelledby="activity-title" className="data-panel activity-panel">
      <PanelHeading
        id="activity-title"
        eyebrow="Ledger"
        title="Movimenti recenti"
        meta={`Ultimi ${activity.length}`}
      />
      {activity.length === 0 ? <p className="dashboard-muted">Nessun movimento recente.</p> : null}
      <div className="activity-table-wrap">
        <table className="activity-table">
          <caption className="sr-only">Ultimi movimenti registrati nel ledger</caption>
          <thead>
            <tr>
              <th>Operazione</th>
              <th>Categoria</th>
              <th>Conto</th>
              <th>Data</th>
              <th>Importo</th>
            </tr>
          </thead>
          <tbody>
            {activity.map((item) => (
              <tr className={item.isCancelled ? "is-cancelled" : ""} key={item.id}>
                <td data-label="Operazione">
                  <strong>{item.title}</strong>
                  <span className={`kind-badge is-${item.isCancelled ? "neutral" : item.tone}`}>
                    {item.kindLabel}
                  </span>
                </td>
                <td data-label="Categoria">{item.categoryLabel}</td>
                <td data-label="Conto">{item.accountLabel}</td>
                <td data-label="Data">{formatLocalDate(item.bookedDate)}</td>
                <td data-label="Importo">
                  <FinancialAmount
                    amountMinor={item.amount.amountMinor}
                    currency={item.amount.currency}
                    showPositiveSign={item.tone === "positive"}
                    tone={item.isCancelled ? "neutral" : item.tone}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <a className="text-action dashboard-more-action" href="#transactions">
        Vedi tutti i movimenti
      </a>
    </section>
  );
}

function AccountOverview({ model }: { readonly model: DashboardViewModel }) {
  return (
    <aside aria-label="Conti" className="data-panel accounts-panel dashboard-accounts-secondary">
      <PanelHeading eyebrow="Disponibilità" title="Conti" meta={String(model.counts.accounts)} />
      <div className="home-availability">
        <strong>Disponibilità attuale</strong>
        <FinancialAmount
          amountMinor={model.availableBalance.amountMinor}
          currency={model.availableBalance.currency}
        />
        <p>{`${model.activeLiquidAccountCount} conti attivi · conti correnti, risparmio e contanti`}</p>
      </div>
      {model.accounts.length === 0 ? (
        <p className="dashboard-muted">Nessun conto da mostrare.</p>
      ) : null}
      <ul className="account-list">
        {model.accounts.map((account) => (
          <li key={account.id}>
            <span aria-hidden="true" className="account-mark">
              {account.name.slice(0, 1).toLocaleUpperCase(DEFAULT_LOCALE)}
            </span>
            <span className="account-copy">
              <strong>{account.name}</strong>
              <small>
                {account.typeLabel}
                {account.institution === undefined ? "" : ` · ${account.institution}`}
              </small>
            </span>
            <FinancialAmount
              amountMinor={account.balance.amountMinor}
              className="account-balance"
              currency={account.balance.currency}
              tone={account.balance.amountMinor < 0n ? "negative" : "neutral"}
            />
          </li>
        ))}
      </ul>
    </aside>
  );
}
function EmptyDashboard({
  isSeeding,
  onAddDemoData,
  demoSeedAllowed,
}: {
  readonly isSeeding: boolean;
  readonly onAddDemoData: () => void;
  readonly demoSeedAllowed: boolean;
}) {
  return (
    <section aria-labelledby="empty-dashboard-title" className="empty-dashboard">
      <span aria-hidden="true" className="empty-dashboard-mark">
        N
      </span>
      <div>
        <p className="eyebrow">Dati finanziari verificati</p>
        <h2 id="empty-dashboard-title">Il ledger è pronto per i primi dati</h2>
        <p>
          {demoSeedAllowed
            ? "Nessun dato è stato inserito automaticamente. Puoi usare un dataset interamente sintetico per esplorare la dashboard."
            : "Nessun dato finanziario è presente. Il dataset dimostrativo non è disponibile se altri dati sono presenti o non verificabili."}
        </p>
        {demoSeedAllowed ? (
          <button
            className="primary-action"
            disabled={isSeeding}
            onClick={onAddDemoData}
            type="button"
          >
            {isSeeding ? "Creazione dati demo…" : "Carica dati dimostrativi"}
          </button>
        ) : null}
      </div>
    </section>
  );
}
function trendText(model: DashboardViewModel): string {
  const amount = model.expenseTrend.difference.amountMinor;
  if (amount === 0n) return "Hai speso quanto il mese scorso.";
  const formatted = formatMinorUnits(
    model.expenseTrend.difference.amountMinor < 0n
      ? -model.expenseTrend.difference.amountMinor
      : model.expenseTrend.difference.amountMinor,
    model.currency,
  );
  return amount < 0n
    ? `Hai speso ${formatted} meno del mese scorso.`
    : `Hai speso ${formatted} in più rispetto al mese scorso.`;
}
function formatLocalDate(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(DEFAULT_LOCALE, {
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
    year: "numeric",
  }).format(new Date(Date.UTC(year ?? 0, (month ?? 1) - 1, day ?? 1)));
}
