import { financialPeriodBounds } from "@nexora/domain";
import { useEffect, useRef, useState } from "react";

const monthFormatter = new Intl.DateTimeFormat("it-IT", { month: "long", timeZone: "UTC" });
const months = Array.from({ length: 12 }, (_, month) => {
  const label = monthFormatter.format(new Date(Date.UTC(2024, month, 1)));
  return label[0]!.toLocaleUpperCase("it-IT") + label.slice(1);
});

function supported(period: string, startDay: number): boolean {
  try {
    financialPeriodBounds(period, startDay);
    return true;
  } catch {
    return false;
  }
}

function shift(period: string, delta: number): string {
  const [year = 0, month = 0] = period.split("-").map(Number);
  const index = year * 12 + month - 1 + delta;
  return `${String(Math.floor(index / 12)).padStart(4, "0")}-${String((index % 12) + 1).padStart(2, "0")}`;
}

export function PeriodSelector({
  period,
  label,
  startDay,
  onChange,
}: {
  readonly period: string;
  readonly label: string;
  readonly startDay: number;
  readonly onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState(period.slice(0, 4));
  const [month, setMonth] = useState(Number(period.slice(5, 7)) - 1);
  const [focused, setFocused] = useState(month);
  const [error, setError] = useState("");
  const wrapper = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const focusMonth = (next: number) => {
    setFocused(next);
    buttons.current[next]?.focus();
  };
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  const openPicker = () => {
    const activeMonth = Number(period.slice(5, 7)) - 1;
    setYear(period.slice(0, 4));
    setMonth(activeMonth);
    setFocused(activeMonth);
    setError("");
    setOpen(true);
    requestAnimationFrame(() => buttons.current[activeMonth]?.focus());
  };
  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => trigger.current?.focus());
  };
  const previous = shift(period, -1),
    next = shift(period, 1);
  return (
    <div className="home-period" ref={wrapper}>
      <button
        type="button"
        aria-label="Periodo precedente"
        disabled={!supported(previous, startDay)}
        onClick={() => onChange(previous)}
      >
        ‹
      </button>
      <button
        type="button"
        ref={trigger}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={openPicker}
      >
        {label}
      </button>
      <button
        type="button"
        aria-label="Periodo successivo"
        disabled={!supported(next, startDay)}
        onClick={() => onChange(next)}
      >
        ›
      </button>
      {open ? (
        <div
          className="home-period-popover"
          role="dialog"
          aria-label="Seleziona mese e anno"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.preventDefault();
              close();
            }
          }}
        >
          <label>
            Anno{" "}
            <input
              type="number"
              value={year}
              onChange={(event) => {
                setYear(event.target.value);
                setError("");
              }}
              aria-describedby={error ? "period-error" : undefined}
            />
          </label>
          <div
            className="home-period-months"
            ref={grid}
            aria-label="Mesi"
            role="group"
            onKeyDown={(event) => {
              const columns = grid.current
                ? getComputedStyle(grid.current).gridTemplateColumns.split(" ").length
                : 4;
              let target = focused;
              if (event.key === "Home") target = 0;
              else if (event.key === "End") target = 11;
              else if (event.key === "ArrowLeft" && focused % columns > 0) target--;
              else if (
                event.key === "ArrowRight" &&
                focused % columns < columns - 1 &&
                focused < 11
              )
                target++;
              else if (event.key === "ArrowUp" && focused >= columns) target -= columns;
              else if (event.key === "ArrowDown" && focused + columns < 12) target += columns;
              else if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key))
                return;
              event.preventDefault();
              focusMonth(target);
            }}
          >
            {months.map((name, index) => (
              <button
                key={name}
                ref={(node) => {
                  buttons.current[index] = node;
                }}
                type="button"
                tabIndex={index === focused ? 0 : -1}
                aria-pressed={index === month}
                onFocus={() => setFocused(index)}
                onClick={() => setMonth(index)}
              >
                {name}
              </button>
            ))}
          </div>
          {error ? (
            <p id="period-error" role="alert">
              {error}
            </p>
          ) : null}
          <div className="form-actions">
            <button type="button" onClick={close}>
              Annulla
            </button>
            <button
              type="button"
              onClick={() => {
                const candidate = `${year}-${String(month + 1).padStart(2, "0")}`;
                if (!/^\d{4}$/.test(year) || !supported(candidate, startDay)) {
                  setError("Inserisci un anno e un periodo supportati.");
                  return;
                }
                onChange(candidate);
                close();
              }}
            >
              Applica
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
