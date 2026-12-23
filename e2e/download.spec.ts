import { expect, test } from "@playwright/test";

test("a lecture downloads through the Download button as an attachment", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("#audio-list article").first();
  await expect(card.locator('input[name="url"]')).toHaveValue(/^https:\/\/[^/]*ctfassets\.net\//);

  const downloadStarted = page.waitForEvent("download");
  await card.getByRole("button", { name: /Download/ }).click();
  const download = await downloadStarted;

  expect(download.suggestedFilename()).not.toBe("");
  // Lecture files are tens of megabytes; the start of the download is enough.
  await download.cancel();
});

test("following an old download link is refused", async ({ request }) => {
  const response = await request.get("/api/download?url=https://assets.ctfassets.net/n7lbwg9xm90s/a/b/c.mp4");

  expect(response.status()).toBe(405);
});
