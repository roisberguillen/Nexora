import { Account, Category, LocalDate, Money, Transaction } from "@nexora/domain";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { buildDashboardViewModel } from "./buildDashboardViewModel";
import { ExpenseChart } from "./ExpenseChart";

it("keeps the same accessible values while switching from bars to pie", async () => {
  const account = Account.create({ id: "a", name: "Sintetico", type: "checking", currency: "EUR" });
  const categories = ["uno", "due", "tre", "quattro"].map((id) =>
    Category.create({ id, name: id, kindScope: "expense" }),
  );
  const transactions = categories.map((category, i) =>
    Transaction.create({
      id: `t${i}`,
      accountId: "a",
      kind: "expense",
      status: "booked",
      amount: Money.fromMinor(BigInt(-400 + i * 100), "EUR"),
      bookedDate: LocalDate.parse("2026-08-10"),
      categoryId: category.id,
    }),
  );
  const model = buildDashboardViewModel({
    accounts: [account],
    categories,
    transactions,
    transfers: [],
    selectedPeriod: "2026-08",
  });
  const user = userEvent.setup();
  render(<ExpenseChart model={model} />);
  const table = screen.getByRole("table");
  expect(within(table).getByRole("rowheader", { name: "Altre" })).toBeVisible();
  const before = table.textContent;
  await user.click(screen.getByRole("button", { name: "Torta" }));
  expect(screen.getByRole("button", { name: "Torta" })).toHaveAttribute("aria-pressed", "true");
  expect(table.textContent).toBe(before);
});

it("renders Home category percentages with two fixed Italian decimals", () => {
  const account = Account.create({ id: "a", name: "Sintetico", type: "checking", currency: "EUR" });
  const categories = ["a", "b", "c", "d"].map((id) =>
    Category.create({ id, name: id, kindScope: "expense" }),
  );
  const transactions = [1n, 2n, 1n, 96n].map((amount, i) =>
    Transaction.create({
      id: `p${i}`,
      accountId: "a",
      kind: "expense",
      status: "booked",
      amount: Money.fromMinor(-amount, "EUR"),
      bookedDate: LocalDate.parse("2026-08-10"),
      categoryId: categories[i]!.id,
    }),
  );
  const model = buildDashboardViewModel({
    accounts: [account],
    categories,
    transactions,
    transfers: [],
    selectedPeriod: "2026-08",
  });
  render(<ExpenseChart model={model} />);
  const table = screen.getByRole("table");
  expect(within(table).getByRole("rowheader", { name: "a" }).closest("tr")?.textContent).toContain(
    "1,00%",
  );
  expect(table.textContent).toContain("2,00%");
  expect(table.textContent).toContain("1,00%");
  expect(table.textContent).toContain("96,00%");
});
