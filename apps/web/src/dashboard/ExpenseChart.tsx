import { FinancialAmount, formatPercentage } from "@nexora/ui";
import { useState } from "react";
import type { DashboardViewModel } from "./buildDashboardViewModel";

export function ExpenseChart({
  model,
  value,
  onChange,
}: {
  readonly model: DashboardViewModel;
  readonly value?: "barre" | "torta" | undefined;
  readonly onChange?: ((mode: "barre" | "torta") => void) | undefined;
}) {
  const [localMode, setLocalMode] = useState<"barre" | "torta">("barre");
  const mode = value ?? localMode;
  const setMode = (next: "barre" | "torta") => {
    setLocalMode(next);
    onChange?.(next);
  };
  const entries = model.topExpenseCategories;
  const total = entries.reduce((sum, entry) => sum + entry.amount.amountMinor, 0n);
  let offset = 0;
  return (
    <section className="data-panel home-expense-chart" aria-labelledby="expense-chart-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">{model.periodLabel}</p>
          <h2 id="expense-chart-title">Spese per categoria</h2>
        </div>
        <div className="form-actions" aria-label="Tipo di grafico">
          <button type="button" aria-pressed={mode === "barre"} onClick={() => setMode("barre")}>
            Barre
          </button>
          <button type="button" aria-pressed={mode === "torta"} onClick={() => setMode("torta")}>
            Torta
          </button>
        </div>
      </div>
      {entries.length === 0 || total <= 0n ? (
        <p>
          {model.income.amountMinor === 0n && model.expense.amountMinor === 0n
            ? "Nessun movimento in questo mese"
            : "Nessuna spesa nel periodo"}
        </p>
      ) : (
        <>
          <p>
            Totale spese: <FinancialAmount amountMinor={total} currency={model.currency} />
          </p>
          {mode === "barre" ? (
            <div className="home-chart-bars" aria-hidden="true">
              {entries.map((entry, index) => (
                <div
                  key={entry.id}
                  className={`home-chart-bar chart-${index + 1}`}
                  style={{ width: `${Number((entry.amount.amountMinor * 10000n) / total) / 100}%` }}
                />
              ))}
            </div>
          ) : (
            <svg className="home-chart-pie" viewBox="0 0 100 100" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r="35"
                fill="none"
                stroke="var(--color-card)"
                strokeWidth="28"
              />
              {entries.map((entry, index) => {
                const portion = Number((entry.amount.amountMinor * 1000000n) / total) / 10000;
                const start = offset;
                offset += portion;
                return (
                  <circle
                    key={entry.id}
                    className={`home-chart-segment chart-${index + 1}`}
                    cx="50"
                    cy="50"
                    r="35"
                    fill="none"
                    strokeWidth="28"
                    pathLength="100"
                    strokeDasharray={`${Math.max(0, portion - 0.5)} ${100 - Math.max(0, portion - 0.5)}`}
                    strokeDashoffset={-start}
                    transform="rotate(-90 50 50)"
                  />
                );
              })}
            </svg>
          )}
          <table>
            <caption>Spese per categoria nel periodo {model.periodLabel}</caption>
            <thead>
              <tr>
                <th scope="col">Categoria</th>
                <th scope="col">Importo</th>
                <th scope="col">Percentuale</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, index) => (
                <tr key={entry.id}>
                  <th scope="row">
                    <span aria-hidden="true" className={`home-chart-key chart-${index + 1}`} />{" "}
                    {entry.label}
                  </th>
                  <td>
                    <FinancialAmount
                      amountMinor={entry.amount.amountMinor}
                      currency={entry.amount.currency}
                    />
                  </td>
                  <td>{formatPercentage(entry.percentageOfExpenses, 2, 2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </section>
  );
}
