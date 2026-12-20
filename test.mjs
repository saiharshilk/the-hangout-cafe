import { chromium } from "playwright";
import fs from "node:fs";
fs.mkdirSync("shots", { recursive: true });
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
for (let width of [1360, 390]) {
  let p = await b.newPage({ viewport: { width, height: 850 } });
  p.on("pageerror", (e) => console.log(e.message));
  p.on("console", (e) => {
    if (e.type() === "error") console.log(e.text().slice(0, 180));
  });
  for (let route of ["", "menu", "backyard", "help", "visit"]) {
    await p.goto(
      (process.argv[2] || "http://localhost:5176/the-hangout-cafe/") +
        "#/" +
        route,
    );
    await p.waitForTimeout(route ? 900 : 3100);
    console.log(
      width,
      route,
      await p.evaluate(() => [
        document.body.scrollWidth,
        document.querySelector("main")?.innerText.slice(0, 20),
      ]),
    );
    await p.screenshot({ path: "shots/" + width + route + ".png" });
  }
  await p.close();
}
await b.close();
