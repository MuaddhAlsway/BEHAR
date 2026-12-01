import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const locale of ["en", "ar"]) {
  test(`${locale} course management renders without overflow`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/${locale}/instructor/courses`);
    await expect(page.locator(".course-management-header")).toBeVisible();
    await expect(page.locator(".instructor-course-library")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.dir)).toBe(locale === "ar" ? "rtl" : "ltr");
  });
}

for (const locale of ["en", "ar"]) {
  test(`${locale} course management has no serious or critical axe violations`, async ({ page }) => {
    await page.goto(`/${locale}/instructor/courses`);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    const seriousOrCritical = results.violations.filter((violation) =>
      ["serious", "critical"].includes(violation.impact)
    );
    expect(seriousOrCritical, JSON.stringify(seriousOrCritical, null, 2)).toEqual([]);
  });
}

test("course action dialog passes an axe audit and restores focus", async ({ page }) => {
  await page.goto("/en/instructor/courses");
  const trigger = page.getByRole("button", { name: /course actions/i }).first();
  await trigger.click();
  await page.getByRole("menuitem", { name: /edit details/i }).click();
  const dialog = page.getByRole("dialog");
  const results = await new AxeBuilder({ page })
    .include(".course-actions-modal")
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  const seriousOrCritical = results.violations.filter((violation) =>
    ["serious", "critical"].includes(violation.impact)
  );
  expect(seriousOrCritical, JSON.stringify(seriousOrCritical, null, 2)).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("course creation studio steps pass axe audit and expose labelled controls", async ({ page }) => {
  await page.goto("/en/instructor/courses");
  const opener = page.locator("#instructor-main-content").getByRole("button", { name: /create course/i });
  await opener.click();
  const dialog = page.locator(".ccs-studio");
  for (const step of ["Information", "Curriculum", "Media", "Pricing", "Review"]) {
    await page.getByRole("button", { name: new RegExp(step, "i") }).first().click();
    const results = await new AxeBuilder({ page })
      .include(".ccs-studio")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    const seriousOrCritical = results.violations.filter((violation) =>
      ["serious", "critical"].includes(violation.impact)
    );
    expect(seriousOrCritical, `${step}: ${JSON.stringify(seriousOrCritical, null, 2)}`).toEqual([]);
    if (step !== "Review") {
      await expect(dialog.locator("input, textarea, select").first()).toBeVisible();
    }
  }
});

test("course filters and draft creation update the library", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en/instructor/courses");

  const search = page.getByRole("searchbox");
  await search.fill("does-not-exist");
  await expect(page.getByText(/course library is empty/i)).toBeVisible();

  await page.getByRole("button", { name: /reset/i }).click();
  await expect(page.getByText("Modern React Development")).toBeVisible();

  await page.locator("#instructor-main-content").getByRole("button", { name: /create course/i }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: /save draft/i }).click();
  await expect(page.locator(".course-management-header")).toBeVisible();
});

test("course action menu opens from a course card", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("/en/instructor/courses");
  await page.getByRole("button", { name: /course actions/i }).first().click();
  await expect(page.getByRole("menu").or(page.getByRole("dialog"))).toBeVisible();
});

test("course actions edit, duplicate, archive, and restore update the library", async ({ page }) => {
  await page.goto("/en/instructor/courses");
  const card = page.locator(".icl-card").first();
  const title = card.locator(".icl-card-title");
  const menu = card.getByRole("button", { name: /course actions/i });

  await menu.click();
  await card.getByRole("menuitem", { name: /edit details/i }).click();
  const editDialog = page.getByRole("dialog");
  await editDialog.locator("input").first().fill("QA Edited Course");
  await editDialog.getByRole("button", { name: /save changes/i }).press("Enter");
  await expect(title).toHaveText("QA Edited Course");

  await menu.click();
  await card.getByRole("menuitem", { name: /duplicate course/i }).click();
  await expect(page.locator(".icl-card-title", { hasText: /QA Edited Course \(Copy\)/i })).toBeVisible();

  await menu.click();
  await card.getByRole("menuitem", { name: /archive course/i }).click();
  await page.getByRole("dialog").getByRole("button", { name: /confirm/i }).click();
  await expect(page.locator(".icl-card").filter({ hasText: "QA Edited Course" })).toHaveCount(0);

  await page.getByRole("button", { name: /archived/i }).first().click();
  const archivedCard = page.locator(".icl-card").filter({ hasText: "QA Edited Course" }).first();
  await archivedCard.getByRole("button", { name: /course actions/i }).click();
  await archivedCard.getByRole("menuitem", { name: /restore course/i }).click();
  await page.getByRole("dialog").getByRole("button", { name: /confirm/i }).click();
  await page.locator(".csf-tab").filter({ hasText: /^Drafts/i }).click();
  await expect(page.getByText(/QA Edited Course/i).first()).toBeVisible();
});

test("valid course submission reaches pending review", async ({ page }) => {
  await page.goto("/en/instructor/courses");
  await page.locator("#instructor-main-content").getByRole("button", { name: /create course/i }).click();
  const dialog = page.locator(".ccs-studio");
  await dialog.getByPlaceholder(/modern react development/i).fill("QA Pending Course");
  await dialog.locator("textarea").first().fill("A complete QA course description.");
  await dialog.getByPlaceholder(/web development/i).fill("Web Development");
  await page.getByRole("button", { name: /curriculum/i }).click();
  await dialog.locator(".ccs-section-input").first().fill("Getting started");
  const lessonInputs = dialog.locator('.ccs-lesson input[placeholder]');
  for (let index = 0; index < await lessonInputs.count(); index += 1) {
    await lessonInputs.nth(index).fill(`Lesson ${index + 1}`);
  }
  await page.getByRole("button", { name: /media/i }).click();
  await dialog.locator(".ccs-media-fields input").first().fill("https://example.com/course-cover.png");
  await page.getByRole("button", { name: /review/i }).click();
  await page.getByRole("button", { name: /submit for review/i }).click();
  await expect(page.getByText("QA Pending Course")).toBeVisible();
  await expect(page.locator(".csf-tab").filter({ hasText: /pending/i })).toHaveAttribute("aria-pressed", "true");
});

test("creation studio exposes all five steps and traps focus", async ({ page }) => {
  await page.goto("/en/instructor/courses");
  const opener = page.locator("#instructor-main-content").getByRole("button", { name: /create course/i });
  await opener.click();
  const dialog = page.locator(".ccs-studio");
  await expect(dialog).toBeVisible();

  for (const step of ["Information", "Curriculum", "Media", "Pricing", "Review"]) {
    await expect(page.getByRole("button", { name: new RegExp(step, "i") }).first()).toBeVisible();
  }

  const focusable = dialog.locator("button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])");
  await focusable.last().focus();
  await page.keyboard.press("Tab");
  await expect(focusable.first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});

test("course creation retains data across steps and saves an incomplete draft", async ({ page }) => {
  await page.goto("/en/instructor/courses");
  await page.locator("#instructor-main-content").getByRole("button", { name: /create course/i }).click();
  const dialog = page.locator(".ccs-studio");
  await dialog.getByPlaceholder(/modern react development/i).fill("QA Course");
  await page.getByRole("button", { name: /continue/i }).click();
  await expect(page.getByText(/step 2 of 5/i)).toBeVisible();
  await page.getByRole("button", { name: /add section/i }).click();
  await expect(page.getByPlaceholder(/section title/i).last()).toBeVisible();
  await page.getByRole("button", { name: /media/i }).click();
  await expect(page.getByText(/step 3 of 5/i)).toBeVisible();
  await page.getByRole("button", { name: /pricing/i }).click();
  await expect(page.getByText(/step 4 of 5/i)).toBeVisible();
  await page.getByRole("button", { name: /review/i }).click();
  await expect(page.getByText(/step 5 of 5/i)).toBeVisible();
  await page.getByRole("button", { name: /save draft/i }).click();
  await expect(page.getByText("QA Course")).toBeVisible();
});

for (const width of [320, 375, 430, 768, 1024, 1440, 1920]) {
  test(`course management has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 600 ? 700 : 900 });
    await page.goto("/en/instructor/courses", { waitUntil: "domcontentloaded", timeout: 60000 });
    await expect(page.locator(".course-management-header")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}
