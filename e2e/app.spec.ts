import { expect, test } from "@playwright/test";
import { mkdirSync } from "node:fs";

mkdirSync("test-results/verification", { recursive: true });

test("loads the baseline application", async ({ page }) => {
  const localImageResponses: string[] = [];
  const externalImageRequests: string[] = [];
  page.on("request", (request) => {
    if (
      request.resourceType() === "image" &&
      !request.url().startsWith("http://127.0.0.1:4173/")
    ) {
      externalImageRequests.push(request.url());
    }
  });
  page.on("response", (response) => {
    if (response.url().includes("/images/pins/")) {
      localImageResponses.push(response.url());
    }
  });
  await page.goto("/");
  await expect(page.getByText("design market.")).toBeVisible();
  await expect(page.getByText("המרחב שלי")).toBeVisible();
  await expect(page.locator('[dir="ltr"]').first()).toHaveAttribute(
    "dir",
    "ltr",
  );
  await expect(
    page.getByRole("navigation", { name: "ניווט ראשי" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 1, name: "השראה. עיצוב. בקליק." }),
  ).toBeVisible();
  await expect(page.getByText("מה מעצבים היום?")).toBeVisible();
  await expect(page.getByRole("link", { name: "סלון" })).toBeVisible();
  await expect(page.getByRole("link", { name: "חדר שינה" })).toBeVisible();
  await expect(page.getByRole("link", { name: "חדר ילדים" })).toBeVisible();
  await expect(page.getByRole("link", { name: "חדר נוער" })).toBeVisible();

  await expect
    .poll(async () =>
      page
        .locator("[data-slot] img")
        .evaluateAll((images) =>
          images.every(
            (image) =>
              image instanceof HTMLImageElement &&
              image.complete &&
              image.naturalWidth > 0,
          ),
        ),
    )
    .toBe(true);
  expect(localImageResponses.length).toBeGreaterThanOrEqual(12);
  expect(externalImageRequests).toEqual([]);

  const covers = await page.locator('[data-slot="main"]').evaluateAll((slots) =>
    slots.map((slot) => {
      const cover = slot.parentElement;
      return cover
        ? Array.from(
            cover.querySelectorAll<HTMLImageElement>("[data-slot] img"),
          ).map((image) => image.getAttribute("src"))
        : [];
    }),
  );
  expect(covers).toHaveLength(4);
  for (const coverImages of covers) {
    expect(coverImages).toHaveLength(3);
    expect(new Set(coverImages).size).toBe(3);
  }

  const cover = page.locator('[data-slot="main"]').first().locator("..");
  const coverBox = await cover.boundingBox();
  expect(coverBox).not.toBeNull();
  expect(coverBox!.width / coverBox!.height).toBeCloseTo(4 / 3, 1);
  await expect(page.locator(".lucide-plus")).toBeVisible();
  await expect(page.locator(".lucide-message-circle")).toBeVisible();
  await expect(page.locator(".lucide-layout-grid")).toBeVisible();
  await expect(page.locator(".lucide-user-round")).toBeVisible();
  await expect(page.locator(".lucide-circle-help")).toBeVisible();

  for (const icon of await page
    .locator(
      ".lucide-plus, .lucide-message-circle, .lucide-layout-grid, .lucide-user-round, .lucide-circle-help",
    )
    .all()) {
    await expect(icon).toHaveAttribute("stroke-width", "1.5");
  }
});

test("keeps the sidebar on the right and content on the left", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");

  const sidebar = await page.locator("aside").first().boundingBox();
  const main = await page.locator("main").boundingBox();

  expect(sidebar).not.toBeNull();
  expect(main).not.toBeNull();
  expect(sidebar!.x).toBeGreaterThan(main!.x);
  expect(sidebar!.width).toBe(248);

  const authButton = page.getByRole("button", {
    name: "התחברות",
  });
  await expect(authButton).toBeVisible();
  const authBox = await authButton.boundingBox();
  expect(authBox).not.toBeNull();
  expect(authBox!.y + authBox!.height).toBeLessThanOrEqual(900);
});

test("opens a right-side mobile drawer and restores focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const trigger = page.getByRole("button", { name: "פתיחת ניווט" });
  await trigger.click();

  const drawer = page.getByRole("dialog", { name: "ניווט נייד" });
  await expect(drawer).toBeVisible();

  const drawerBox = await drawer.boundingBox();
  expect(drawerBox).not.toBeNull();
  expect(drawerBox!.x).toBeGreaterThan(390 - drawerBox!.width - 1);

  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("persists the shell across routes without overflow", async ({ page }) => {
  await page.goto("/");
  await page.goto("/design/living-room");

  await expect(page.getByText("design market.")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");

  for (const width of [1440, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 800 });
    const hasOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
    );
    expect(hasOverflow).toBe(false);
  }
});

test("selects a board and navigates to the workspace route", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "סלון" }).click();

  await expect(page).toHaveURL(/\/design\/living-room$/);
  await expect(page.getByText("design market.")).toBeVisible();
  await expect(page.getByRole("link", { name: "מרחבי השראה" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("opens How It Works dialog and returns to board discovery", async ({
  page,
}) => {
  await page.goto("/");

  await page.getByRole("button", { name: "איך זה עובד?" }).click();
  const dialog = page.getByRole("dialog", {
    name: "פחות חיפושים. יותר עיצוב.",
  });
  await expect(dialog).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "פחות חיפושים. יותר עיצוב." }),
  ).toBeVisible();

  await page.getByRole("button", { name: "לבחירת עיצוב" }).click();
  await expect(
    page.getByRole("heading", { level: 2, name: "מה מעצבים היום?" }),
  ).toBeVisible();
});

test("desktop dialog uses horizontal steps and capture verification screenshots", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.screenshot({
    path: "test-results/verification/desktop-home.png",
    fullPage: true,
  });

  const cover = page.locator('[data-slot="main"]').first().locator("..");
  await cover.screenshot({
    path: "test-results/verification/desktop-board-cover.png",
  });

  await page.getByRole("button", { name: "איך זה עובד?" }).click();
  const dialog = page.getByRole("dialog", {
    name: "פחות חיפושים. יותר עיצוב.",
  });
  await expect(dialog).toBeVisible();
  await page.waitForTimeout(260);

  const dialogBox = await dialog.boundingBox();
  expect(dialogBox).not.toBeNull();
  expect(dialogBox!.width).toBeLessThanOrEqual(880);

  await expect(page.locator(".lucide-image")).toBeVisible();
  await expect(page.locator(".lucide-layout-dashboard")).toBeVisible();
  await expect(page.locator(".lucide-shopping-bag")).toBeVisible();

  await page.screenshot({
    path: "test-results/verification/desktop-dialog.png",
  });

  await page.getByRole("button", { name: "סגירת חלון" }).click();
  await expect(dialog).toBeHidden();
});

test("mobile dialog adapts vertically and remains scrollable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 640 });
  await page.goto("/");
  await page.screenshot({
    path: "test-results/verification/mobile-home.png",
    fullPage: true,
  });

  await page.getByRole("button", { name: "פתיחת ניווט" }).click();
  await page
    .getByRole("dialog", { name: "ניווט נייד" })
    .getByRole("button", { name: "סגירת ניווט" })
    .click();
  await page.getByRole("button", { name: "איך זה עובד?" }).click();
  await page.waitForTimeout(260);

  const dialog = page.getByRole("dialog", {
    name: "פחות חיפושים. יותר עיצוב.",
  });
  await expect(dialog).toBeVisible();
  await page.screenshot({
    path: "test-results/verification/mobile-dialog.png",
  });

  const dialogBox = await dialog.boundingBox();
  expect(dialogBox).not.toBeNull();
  expect(dialogBox!.width).toBeLessThanOrEqual(358);
  expect(
    await dialog.evaluate(
      (element) => element.scrollWidth <= element.clientWidth,
    ),
  ).toBe(true);
});

test("loads the correct real pin gallery and switches boards without reload", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/design/living-room");

  await expect(
    page.getByRole("heading", { level: 1, name: "איזה עיצוב אהבתם?" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "סלון" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await page.screenshot({
    path: "test-results/verification/gallery-desktop-living-room.png",
    fullPage: true,
  });

  const pinImages = page.locator("article img");
  await expect(pinImages.first()).toBeVisible();
  await expect
    .poll(async () =>
      pinImages.evaluateAll((images) =>
        images.every(
          (image) =>
            image instanceof HTMLImageElement &&
            image.complete &&
            image.naturalWidth > 0,
        ),
      ),
    )
    .toBe(true);
  await expect(pinImages).toHaveCount(8);

  await page.getByRole("link", { name: "חדר שינה" }).click();
  await expect(page).toHaveURL(/\/design\/bedroom$/);
  await expect(page.getByRole("link", { name: "חדר שינה" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(pinImages).toHaveCount(8);

  await page.goBack();
  await expect(page).toHaveURL(/\/design\/living-room$/);
  await expect(page.getByRole("link", { name: "סלון" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await page.screenshot({
    path: "test-results/verification/gallery-after-desktop.png",
    fullPage: true,
  });
});

test("supports one-click pin selection and preserves AppShell", async ({
  page,
}) => {
  await page.goto("/design/kids-room");

  const pinButton = page
    .getByRole("button", { name: /אני רוצה עיצוב כזה:/ })
    .first();
  await pinButton.click();
  await expect(
    page.getByRole("button", { name: /נבחר:/ }).first(),
  ).toBeVisible();
  await expect(page.getByText("design market.")).toBeVisible();
  await expect(page).toHaveURL(/\/chat\/[^/]+$/);
  await expect(page.locator(".lucide-circle-check").first()).toBeVisible();
  await page.screenshot({
    path: "test-results/verification/gallery-after-selected.png",
    fullPage: true,
  });

  const selectedTarget = page.getByRole("button", { name: /נבחר:/ }).first();
  const beforeBox = await selectedTarget.boundingBox();
  await page.waitForTimeout(200);
  const afterBox = await selectedTarget.boundingBox();
  expect(beforeBox?.width).toBeCloseTo(afterBox?.width ?? 0, 1);
  expect(beforeBox?.height).toBeCloseTo(afterBox?.height ?? 0, 1);

  const selectedStyles = await selectedTarget.evaluate((element) => {
    const button = element as HTMLElement;
    return {
      outlineStyle: getComputedStyle(button).outlineStyle,
      outlineWidth: getComputedStyle(button).outlineWidth,
    };
  });
  expect(selectedStyles.outlineStyle).not.toBe("none");
  expect(parseFloat(selectedStyles.outlineWidth)).toBeGreaterThanOrEqual(2);
});

test("gallery masonry adapts by available width without overflow", async ({
  page,
}) => {
  await page.goto("/design/teen-room");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(500);
  await page.screenshot({
    path: "test-results/verification/gallery-mobile-teen-room.png",
    fullPage: true,
  });

  for (const [width, expectedColumns] of [
    [1920, 4],
    [1440, 4],
    [1024, 2],
    [768, 2],
    [390, 2],
    [320, 1],
  ] as const) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/design/teen-room");
    await page.waitForTimeout(500);

    const columnCount = await page
      .locator("[data-masonry-layout]")
      .evaluate(
        (element) =>
          getComputedStyle(element)
            .gridTemplateColumns.split(" ")
            .filter(Boolean).length,
      )
      .catch(() => 0);

    expect(columnCount).toBe(expectedColumns);
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
      ),
    ).toBe(false);

    const pinWidths = await page
      .locator("article button")
      .evaluateAll((elements) =>
        elements.map((element) => element.getBoundingClientRect().width),
      );
    const maxPinWidth = Math.max(...pinWidths);
    expect(maxPinWidth).toBeLessThanOrEqual(width === 320 ? 288.5 : 260.5);
  }
});

test("pin selection creates conversation and scrolls the workspace owner", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/design/living-room");

  await page.waitForTimeout(600);
  const initialScrollTop = await page
    .locator("main")
    .evaluate((main) => main.scrollTop);
  const initialUrl = page.url();

  await page.evaluate(() => {
    const button = document.querySelector<HTMLButtonElement>("article button");
    button?.click();
  });

  await expect(
    page.getByRole("region", { name: "השראה שנבחרה" }),
  ).toBeVisible();
  await page.waitForTimeout(800);

  const finalScrollTop = await page
    .locator("main")
    .evaluate((main) => main.scrollTop);
  const conversationBounds = await page
    .getByRole("region", { name: "השראה שנבחרה" })
    .boundingBox();
  const galleryMounted = await page
    .locator("[data-masonry-layout]")
    .isVisible();

  expect(finalScrollTop).toBeGreaterThan(initialScrollTop);
  expect(conversationBounds).not.toBeNull();
  expect(conversationBounds!.y).toBeLessThan(900);
  expect(conversationBounds!.y + conversationBounds!.height).toBeGreaterThan(0);
  expect(galleryMounted).toBe(true);
  expect(page.url()).toBe(initialUrl);

  await page.evaluate(() => {
    const main = document.querySelector("main");
    main?.scrollTo({ top: 0, behavior: "auto" });
  });
  await expect(
    page.getByRole("button", { name: /נבחר:/ }).first(),
  ).toBeVisible();
});

test("captures required gallery visual states", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.waitForTimeout(300);
  await page.screenshot({
    path: "artifacts/phase-7a/home-before.png",
    fullPage: true,
  });
  await page.screenshot({
    path: "artifacts/phase-7a/home-after.png",
    fullPage: true,
  });

  await page.goto("/design/living-room");
  await page.waitForTimeout(600);

  await page.screenshot({
    path: "test-results/verification/gallery-before.png",
    fullPage: true,
  });
  await page.screenshot({
    path: "artifacts/phase-7a/gallery-before.png",
    fullPage: true,
  });
  await page.screenshot({
    path: "test-results/verification/gallery-after-desktop.png",
    fullPage: true,
  });
  await page.screenshot({
    path: "artifacts/phase-7a/gallery-after.png",
    fullPage: true,
  });

  await page.evaluate(() => {
    const button = document.querySelector<HTMLButtonElement>("article button");
    button?.click();
  });
  await page.waitForTimeout(220);
  await page.screenshot({
    path: "test-results/verification/gallery-after-selected.png",
    fullPage: true,
  });
  await page.screenshot({
    path: "artifacts/phase-7a/conversation-desktop.png",
    fullPage: true,
  });
  await expect(page.locator(".lucide-circle-check").first()).toBeVisible();

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/design/living-room");
  await page.waitForTimeout(600);
  await page.screenshot({
    path: "test-results/verification/gallery-after-mobile.png",
    fullPage: true,
  });
  await page.screenshot({
    path: "artifacts/phase-7a/conversation-mobile.png",
    fullPage: true,
  });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/design/living-room");
  await page.waitForTimeout(600);
  await page.evaluate(() => {
    const main = document.querySelector("main");
    main?.scrollTo({ top: 0, behavior: "auto" });
  });
  await page.screenshot({
    path: "artifacts/phase-7a/gallery-after-return-scroll.png",
    fullPage: true,
  });
});
