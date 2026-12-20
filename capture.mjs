import { chromium } from "playwright";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://localhost:5176/the-hangout-cafe/");
await p.waitForSelector("canvas");
await p.waitForTimeout(3200);
await p.addStyleTag({ content: ".note,.tools{visibility:hidden}" });
await p.locator("canvas").first().screenshot({ path: "shots/model.png" });
await browser.close();
