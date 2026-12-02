import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("periodo e grafico mantengono i dati coerenti fra barre e torta", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-07-16T10:00:00+02:00"));
  await page.goto("/");
  await page.getByRole("button", { name: "Carica dati dimostrativi" }).click();
  await expect(page.getByText("Dataset dimostrativo salvato nel dispositivo.")).toBeVisible();
  const chart = page.getByRole("region", { name: "Spese per categoria" });
  const table = chart.getByRole("table");
  await expect(table).toBeVisible();
  const values = (await table.textContent())!;
  await chart.getByRole("button", { name: "Torta" }).click();
  await expect(chart.getByRole("button", { name: "Torta" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(table).toHaveText(values);
  await page.getByRole("button", { name: "Periodo successivo" }).click();
  await expect(page.getByRole("button", { name: "agosto 2026" })).toBeVisible();
  await expect(chart.getByText("Nessun movimento in questo mese")).toBeVisible();
  await page.getByRole("button", { name: "agosto 2026" }).click();
  const picker = page.getByRole("dialog", { name: "Seleziona mese e anno" });
  await picker.getByRole("button", { name: "Luglio" }).click();
  await expect(page.getByRole("button", { name: "agosto 2026" })).toBeVisible();
  await picker.getByRole("button", { name: "Applica" }).click();
  await expect(page.getByRole("button", { name: "luglio 2026" })).toBeVisible();
  await expect(table).toHaveText(values);

  // A fourth expense category exercises the ordinal Other color in both representations.
  await page.evaluate(() => {
    window.location.hash = "transactions";
  });
  await expect(page.locator("#main-content")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await page.getByRole("main").getByRole("button", { name: "Nuovo movimento" }).click();
  const kind = page.locator('select[name="kind"]');
  if (await kind.count()) {
    await kind.selectOption("expense");
  } else {
    await page.getByRole("radio", { name: "Uscita", exact: true }).check();
  }
  await page.getByRole("textbox", { name: "Importo" }).fill("12,34");
  await page.getByLabel("Data").fill("2026-07-16");
  await page.getByLabel("Descrizione").fill("Quarta categoria sintetica");
  await page.getByRole("button", { name: "Salva movimento" }).click();
  await expect(page.locator('p.account-feedback[role="status"]')).toContainText(
    "Movimento salvato",
  );
  await page.evaluate(() => {
    window.location.hash = "overview";
  });
  await expect(table.getByRole("rowheader", { name: "Altre" })).toBeVisible();

  for (const [theme, scheme] of [
    ["light", "light"],
    ["dark", "dark"],
    ["system", "light"],
    ["system", "dark"],
  ] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
    }, theme);
    const dark = scheme === "dark";
    await expect(page.locator("#overview")).toHaveCSS(
      "background-color",
      dark ? "rgb(11, 30, 36)" : "rgb(247, 250, 250)",
    );
    await expect(chart).toHaveCSS(
      "background-color",
      dark ? "rgb(18, 44, 51)" : "rgb(255, 255, 255)",
    );
    const bars = chart.getByRole("button", { name: "Barre" });
    await expect(bars).toHaveCSS(
      "border-top-color",
      dark ? "rgb(138, 174, 179)" : "rgb(85, 119, 125)",
    );
    await expect(chart.getByRole("button", { name: "Torta" })).toHaveCSS(
      "background-color",
      dark ? "rgb(31, 70, 80)" : "rgb(221, 236, 238)",
    );
    const series = dark
      ? ["rgb(140, 184, 190)", "rgb(111, 208, 169)", "rgb(240, 154, 141)", "rgb(201, 213, 214)"]
      : ["rgb(18, 59, 70)", "rgb(15, 107, 85)", "rgb(169, 68, 56)", "rgb(90, 107, 112)"];
    for (const [index, color] of series.entries()) {
      await expect(chart.locator(`.home-chart-segment.chart-${index + 1}`)).toHaveCSS(
        "stroke",
        color,
      );
    }
    await bars.hover();
    await expect(bars).toHaveCSS(
      "background-color",
      dark ? "rgb(27, 58, 66)" : "rgb(232, 240, 241)",
    );
    await page.mouse.down();
    await expect(bars).toHaveCSS(
      "background-color",
      dark ? "rgb(36, 74, 82)" : "rgb(217, 230, 232)",
    );
    await expect(bars).toHaveCSS("color", dark ? "rgb(228, 240, 240)" : "rgb(16, 42, 48)");
    await page.mouse.up();
    for (const [index, color] of series.entries()) {
      await expect(chart.locator(`.home-chart-bar.chart-${index + 1}`)).toHaveCSS(
        "background-color",
        color,
      );
    }
    await expect(table.locator("td:last-child").first()).toHaveCSS(
      "font-variant-numeric",
      "tabular-nums",
    );
    await expect(page.locator(".home-savings-rate")).toHaveCSS(
      "font-variant-numeric",
      "tabular-nums",
    );
    expect((await new AxeBuilder({ page }).include("#overview").analyze()).violations).toEqual([]);
    await chart.getByRole("button", { name: "Torta" }).click();
  }

  await page.getByRole("button", { name: "luglio 2026" }).press("Enter");
  await picker.getByRole("spinbutton", { name: "Anno" }).fill("0001");
  await picker.getByRole("button", { name: "Gennaio" }).click();
  await picker.getByRole("button", { name: "Applica" }).click();
  const previous = page.getByRole("button", { name: "Periodo precedente" });
  await expect(previous).toBeDisabled();
  for (const scheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await expect(previous).toHaveCSS(
      "background-color",
      scheme === "dark" ? "rgb(32, 56, 61)" : "rgb(231, 239, 240)",
    );
    await expect(previous).toHaveCSS(
      "color",
      scheme === "dark" ? "rgb(133, 157, 161)" : "rgb(91, 112, 116)",
    );
  }
});

test("la Home mostra i moduli per un ledger vuoto verificato", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Il ledger è pronto per i primi dati" }),
  ).toBeVisible();
  await expect(page.getByRole("region", { name: "Riepilogo finanziario" })).toContainText("0,00");
  for (const name of [
    "Budget",
    "Prossime uscite",
    "Debiti",
    "Investimenti",
    "Movimenti recenti",
    "Conti",
  ]) {
    await expect(
      page.locator("#overview").getByRole("heading", { name, exact: true }),
    ).toBeVisible();
  }
  await expect(page.getByRole("button", { name: "Carica dati dimostrativi" })).toBeEnabled();
  const dimensions = await page.evaluate(() => ({
    width: document.documentElement.clientWidth,
    scroll: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.width);
  for (const [theme, colorScheme] of [
    ["light", "light"],
    ["dark", "dark"],
    ["system", "light"],
    ["system", "dark"],
  ] as const) {
    await page.emulateMedia({ colorScheme });
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
    }, theme);
    const results = await new AxeBuilder({ page }).include("#overview").analyze();
    expect(results.violations, `${theme}/${colorScheme}`).toEqual([]);
  }
});

test("la Home rilegge una scrittura IndexedDB da un'altra scheda", async ({
  context,
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== "chromium-1440",
    "La coerenza fra schede non dipende dal viewport",
  );
  await context.addInitScript(() => localStorage.setItem("nexora.ledger-storage.v1", "indexeddb"));
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Il ledger è pronto per i primi dati" }),
  ).toBeVisible();
  const other = await context.newPage();
  await other.goto("/#accounts");
  await other.getByRole("button", { name: "Nuovo conto" }).click();
  await other.getByLabel("Nome conto").fill("Conto sintetico seconda scheda");
  await other.getByRole("button", { name: "Crea conto" }).click();
  await expect(other.getByRole("status")).toContainText("Conto creato e salvato");
  await page.reload();
  await expect(page.getByRole("complementary", { name: "Conti" })).toContainText(
    "Conto sintetico seconda scheda",
  );
  await expect(
    page.getByRole("heading", { name: "Il ledger è pronto per i primi dati" }),
  ).toHaveCount(0);
  await other.close();
});

async function expectAccountLabelsFit(page: import("@playwright/test").Page) {
  const row = page.locator("#overview .dashboard-accounts-secondary .account-list li").first();
  await expect(row).toContainText("Banca campione");
  await expect(row.locator(".account-balance")).toContainText("3.747,10");

  const geometry = await row.evaluate((element) => {
    const copy = element.querySelector<HTMLElement>(".account-copy");
    const amount = element.querySelector<HTMLElement>(".account-balance");
    if (!copy || !amount) throw new Error("Account label or balance missing");
    const label = copy.querySelector<HTMLElement>("small");
    const name = copy.querySelector<HTMLElement>("strong");
    if (!label || !name) throw new Error("Account name or institution missing");

    const measure = () => {
      const rowBounds = element.getBoundingClientRect();
      const balanceBounds = amount.getBoundingClientRect();
      const labels = [name, label].map((node) => {
        const rect = node.getBoundingClientRect();
        return {
          clipped: node.scrollWidth > node.clientWidth || node.scrollHeight > node.clientHeight,
          overlapsBalance:
            rect.left < balanceBounds.right &&
            rect.right > balanceBounds.left &&
            rect.top < balanceBounds.bottom &&
            rect.bottom > balanceBounds.top,
        };
      });
      return {
        labels,
        balanceClipped:
          amount.scrollWidth > amount.clientWidth ||
          balanceBounds.left < rowBounds.left ||
          balanceBounds.right > rowBounds.right,
      };
    };

    const normal = measure();
    const original = label.textContent;
    label.textContent =
      "Conto corrente · Banca campione con una denominazione sintetica particolarmente lunga";
    const long = measure();
    label.textContent = original;
    return { normal, long };
  });
  for (const result of [geometry.normal, geometry.long]) {
    expect(result.balanceClipped).toBe(false);
    for (const label of result.labels) {
      expect(label.clipped).toBe(false);
      expect(label.overlapsBalance).toBe(false);
    }
  }
}

test("la dashboard sintetica è accessibile e responsive", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Panoramica finanziaria" })).toBeVisible(
    {
      timeout: 15_000,
    },
  );

  await page.getByRole("button", { name: "Carica dati dimostrativi" }).click();
  await expect(page.getByText("Dataset dimostrativo salvato nel dispositivo.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Movimenti recenti" })).toBeVisible();
  await expect(page.getByRole("complementary", { name: "Conti" })).toContainText(
    "Disponibilità attuale",
  );
  await expect(page.getByText("Entrate del periodo")).toBeVisible();
  await expect(page.getByText("Uscite del periodo", { exact: true })).toBeVisible();
  await expect(page.getByText("Risparmi del periodo")).toBeVisible();
  await expect(page.getByRole("region", { name: "Debiti" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Investimenti" })).toBeVisible();
  await expect(page.getByText("Conto quotidiano demo → Riserva demo")).toHaveCount(1);
  await expectAccountLabelsFit(page);

  const longAmountFits = await page.evaluate(() => {
    const values = [
      ...document.querySelectorAll<HTMLElement>(
        '#overview .home-kpi-grid .financial-amount, #overview .activity-panel td[data-label="Importo"] .financial-amount',
      ),
    ];
    return values.map((value) => {
      const original = value.textContent;
      value.textContent = "-90.071.992.547.409,93 €";
      const container = value.closest(".metric-card, td");
      if (!container) throw new Error("Amount container missing");
      const bounds = container.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(value);
      const fits = [...range.getClientRects()].every(
        (rect) => rect.left >= bounds.left - 1 && rect.right <= bounds.right + 1,
      );
      value.textContent = original;
      return fits;
    });
  });
  expect(longAmountFits.length).toBeGreaterThan(3);
  expect(longAmountFits.every(Boolean)).toBe(true);

  const activityClipping = await page.locator("#overview .activity-panel").evaluate((panel) => {
    const bounds = panel.getBoundingClientRect();
    return [...panel.querySelectorAll("td[data-label='Importo'] .financial-amount")].some(
      (amount) => {
        const rect = amount.getBoundingClientRect();
        return rect.left < bounds.left || rect.right > bounds.right;
      },
    );
  });
  expect(activityClipping).toBe(false);

  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth);

  const accessibility = await new AxeBuilder({ page }).analyze();
  expect(accessibility.violations).toEqual([]);

  await page.emulateMedia({ colorScheme: "dark" });
  for (const theme of ["dark", "system"]) {
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
    }, theme);
    await expectAccountLabelsFit(page);
    const navAccessibility = await new AxeBuilder({ page })
      .include(".mobile-bottom-navigation")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(navAccessibility.violations).toEqual([]);

    const homeAccessibility = await new AxeBuilder({ page })
      .include("#overview")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(
      homeAccessibility.violations.filter((violation) => violation.id === "color-contrast"),
    ).toEqual([]);

    const positive = page.locator("#overview .financial-amount.is-positive").first();
    const negative = page.locator("#overview .financial-amount.is-negative").first();
    await expect(positive).toHaveCSS("color", "rgb(111, 208, 169)");
    await expect(negative).toHaveCSS("color", "rgb(240, 154, 141)");

    const navItems = page.locator(".mobile-nav-item");
    if (await navItems.first().isVisible()) {
      await navItems.nth(1).focus();
      await page.keyboard.press("Shift+Tab");
      await expect(navItems.first()).toBeFocused();
      await expect(navItems.first()).toHaveCSS("outline-color", "rgb(169, 228, 231)");
      await page.keyboard.press("Tab");
      await expect(navItems.nth(1)).toBeFocused();
      await expect(navItems.nth(1)).toHaveCSS("outline-color", "rgb(169, 228, 231)");
    }
  }
});

test("il focus dei collegamenti Home resta sopra la navigazione mobile", async ({
  page,
}, testInfo) => {
  test.skip(
    !["chromium-320", "chromium-375", "chromium-390", "chromium-768"].includes(
      testInfo.project.name,
    ),
  );
  await page.goto("/");
  await page.getByRole("button", { name: "Carica dati dimostrativi" }).click();
  await expect(page.getByText("Dataset dimostrativo salvato nel dispositivo.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Movimenti recenti" })).toBeVisible();

  for (const [theme, scheme, color] of [
    ["light", "light", "rgb(11, 93, 107)"],
    ["system", "light", "rgb(11, 93, 107)"],
    ["dark", "dark", "rgb(169, 228, 231)"],
    ["system", "dark", "rgb(169, 228, 231)"],
  ] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.reload();
    await expect(page.getByRole("heading", { name: "Movimenti recenti" })).toBeVisible();
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
    }, theme);
    const seen: string[] = [];
    for (let i = 0; i < 50; i += 1) {
      await page.keyboard.press("Tab");
      const focused = await page.evaluate(() => {
        const element = document.activeElement as HTMLElement;
        const navigation = document.querySelector(".mobile-bottom-navigation");
        const rect = element.getBoundingClientRect();
        const bar = navigation?.getBoundingClientRect();
        const name = element.textContent?.trim() ?? "";
        const targets = [
          "Configura budget",
          "Vedi prestiti",
          "Vedi investimenti",
          "Vedi tutti i movimenti",
        ];
        if (!targets.includes(name) || !bar) return { name: "", valid: true };
        return {
          name,
          valid: element.matches(":focus-visible") && rect.bottom + 6 <= bar.top && rect.top >= 0,
          color: getComputedStyle(element).outlineColor,
        };
      });
      if (focused.name) {
        seen.push(focused.name);
        expect(focused.valid).toBe(true);
        expect(focused.color).toBe(color);
      }
      if (seen.length === 4) break;
    }
    expect(seen).toEqual([
      "Configura budget",
      "Vedi prestiti",
      "Vedi investimenti",
      "Vedi tutti i movimenti",
    ]);
  }
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#transactions/);
});

test("il focus della sidebar desktop rispetta il tema e la navigazione", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "chromium-1440");

  await page.goto("/");
  await page.getByRole("button", { name: "Carica dati dimostrativi" }).click();
  await expect(page.getByText("Dataset dimostrativo salvato nel dispositivo.")).toBeVisible();
  const links = page.locator(".app-sidebar .navigation-item");
  const active = links.nth(0);
  const inactive = links.nth(2);
  await expect(active).toHaveAttribute("aria-current", "page");
  for (const [theme, scheme, color] of [
    ["light", "light", "rgb(11, 93, 107)"],
    ["system", "light", "rgb(11, 93, 107)"],
    ["dark", "dark", "rgb(169, 228, 231)"],
    ["system", "dark", "rgb(169, 228, 231)"],
  ] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await page.evaluate((value) => {
      document.documentElement.dataset.theme = value;
    }, theme);
    await links.nth(1).focus();
    await page.keyboard.press("Shift+Tab");
    await expect(active).toBeFocused();
    await expect(active).toHaveCSS("outline-color", color);
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(inactive).toBeFocused();
    await expect(inactive).toHaveCSS("outline-color", color);
    await expect(inactive).toHaveCSS("outline-width", "3px");
    await expect(inactive).toHaveCSS("outline-offset", "3px");
    const fits = await inactive.evaluate((element) => {
      const sidebar = element.closest(".app-sidebar");
      if (!sidebar) return false;
      const rect = element.getBoundingClientRect();
      const parent = sidebar.getBoundingClientRect();
      return (
        rect.left - 6 >= parent.left &&
        rect.right + 6 <= parent.right &&
        rect.top - 6 >= parent.top &&
        rect.bottom + 6 <= parent.bottom
      );
    });
    expect(fits).toBe(true);
  }
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#accounts/);
});

test("la dashboard desktop resta coerente con la baseline visuale", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "chromium-1440");

  await page.clock.setFixedTime(new Date("2026-07-16T10:00:00+02:00"));
  await page.goto("/");
  await page.getByRole("button", { name: "Carica dati dimostrativi" }).click();
  await expect(page.getByText("Dataset dimostrativo salvato nel dispositivo.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Movimenti recenti" })).toBeVisible();

  await expect(page).toHaveScreenshot("dashboard-1440.png", {
    animations: "disabled",
    fullPage: true,
    maxDiffPixelRatio: 0.015,
  });
});
