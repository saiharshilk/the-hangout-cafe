import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("shots", { recursive: true });
const url =
  process.argv[2] || "https://saiharshilk.github.io/the-hangout-cafe/";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const width of [1360, 390]) {
    const p = await b.newPage({
      viewport: { width, height: 850 },
      reducedMotion: width === 390 ? "reduce" : "no-preference",
    });
    p.setDefaultTimeout(16000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    let click = async (name) =>
      p.getByRole("button", { name, exact: true }).first().click();
    await p.goto(url);
    await p.locator("canvas").first().waitFor();
    await p.waitForTimeout(2600);
    await p.evaluate(() => document.fonts.ready);
    assert(
      await p.evaluate(() => document.fonts.check('40px "Bagel Fat One"')),
    );
    let scene = p.locator(".mini .world");
    let before = await scene.screenshot();
    await scene.press("ArrowRight");
    await p.waitForTimeout(500);
    assert(!before.equals(await scene.screenshot()));
    await p.locator(".mini .tools button").first().click();
    for (let stop of [
      "Front entrance",
      "Coffee counter",
      "Drive-through",
      "Backyard",
      "Playground",
      "Bean",
    ]) {
      await click(stop);
      await p.waitForTimeout(400);
      assert.equal(await p.locator(".selected").first().innerText(), stop);
    }
    await click("Reset view");
    console.log(width, "camera stops");
    await click("Next drink");
    await p.getByRole("heading", { name: "Oat Chai" }).waitFor();
    for (let text of ["Over ice.", "On the go?", "Bagel break."]) {
      let section = p.locator("section").filter({ hasText: text }).first();
      await section.scrollIntoViewIfNeeded();
      await section.locator("canvas").waitFor();
      await p.waitForTimeout(1100);
      let btn = section.locator("button").first();
      if ((await btn.innerText()) !== "Reset") await btn.click();
      await p.waitForTimeout(700);
      await section.screenshot({
        path: "shots/" + width + text.split(" ")[0] + ".png",
      });
    }
    console.log(width, "features");
    if (width === 390) {
      await click("Open navigation");
      await p.locator("dialog a").first().click();
    } else await p.locator("nav a").first().click();
    await p.getByRole("searchbox").fill("oat");
    await p.locator(".row").first().click();
    await p.locator("dialog[open] canvas").waitFor();
    await click("Close");
    for (let name of ["Hot", "Coffee", "Adventurous", "View drink"])
      await p
        .locator(".quiz")
        .getByRole("button", { name, exact: true })
        .click();
    await p.locator("dialog[open]").getByText("Rose Cardamom Coffee").waitFor();
    await click("Close");
    await p.goto(url + "#/backyard");
    await click("Find Bean");
    await p.goto(url + "#/help");
    await p.reload();
    await p.getByRole("searchbox").fill("Wi-Fi");
    await p.locator("summary").first().click();
    assert(await p.locator("details[open]").count());
    await p.goto(url + "#/visit");
    await p.getByText("Come hang out.").waitFor();
    assert(await p.locator('main a[href="tel:+16158304453"]').count());
    assert(await p.locator('main a[href*="36.2292914,-86.7247497"]').count());
    console.log(width, "routes", errors);
    assert.deepEqual(errors, []);
    await p.close();
  }
  let p = await b.newPage();
  await p.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (t, ...args) {
      return t === "webgl2" ? null : get.call(this, t, ...args);
    };
  });
  await p.goto(url);
  await p.waitForFunction(
    () => document.querySelector(".mini img")?.naturalWidth > 0,
  );
  console.log("fallback loaded");
} finally {
  await b.close();
}
