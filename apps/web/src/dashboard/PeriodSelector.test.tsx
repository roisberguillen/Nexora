import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PeriodSelector } from "./PeriodSelector";

describe("PeriodSelector", () => {
  it("keeps draft selection separate and applies a supported month", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <PeriodSelector period="2026-08" label="agosto 2026" startDay={1} onChange={onChange} />,
    );
    await user.click(screen.getByRole("button", { name: "agosto 2026" }));
    const dialog = screen.getByRole("dialog", { name: "Seleziona mese e anno" });
    await user.click(within(dialog).getByRole("button", { name: "Marzo" }));
    expect(onChange).not.toHaveBeenCalled();
    await user.click(within(dialog).getByRole("button", { name: "Applica" }));
    expect(onChange).toHaveBeenCalledWith("2026-03");
  });
  it("rejects an incomplete year without changing the period", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <PeriodSelector period="2026-08" label="agosto 2026" startDay={1} onChange={onChange} />,
    );
    await user.click(screen.getByRole("button", { name: "agosto 2026" }));
    await user.clear(screen.getByLabelText("Anno"));
    await user.click(screen.getByRole("button", { name: "Applica" }));
    expect(screen.getByRole("alert")).toBeVisible();
    expect(onChange).not.toHaveBeenCalled();
  });
});
