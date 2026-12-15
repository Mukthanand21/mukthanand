// Run from the V2 application directory after changing the artwork or fonts.
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
const asset = async (file, type) =>
  "data:" +
  type +
  ";base64," +
  (await readFile("public/" + file)).toString("base64");
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  await page.setContent(`<style>
 @font-face{font-family:Geist;src:url(${await asset("fonts/geist.woff2", "font/woff2")});font-weight:100 900}
 @font-face{font-family:Noto;src:url(${await asset("fonts/NotoSerifDisplay-Italic.woff2", "font/woff2")});font-style:italic}
 body{background:#f6f2e7;color:#1d3029;margin:0;padding:32px 56px;font-family:Geist}
 img{display:block;width:100%;height:445px;object-fit:cover;border-radius:18px}
 footer{display:flex;justify-content:space-between;align-items:center;height:146px}
 h1{font:550 62px Geist;letter-spacing:-.065em;margin:0}
 em{font:italic 60px Noto;letter-spacing:-.06em}
 p{color:#974529;font:25px monospace}
 </style><img src="${await asset("illustrations/adrift-tech-v2.jpg", "image/jpeg")}" alt="">
 <footer><h1>Mukthanand <em>Reddy Marri</em></h1><p>Software Engineer</p></footer>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/social-preview.jpg", quality: 94 });
  for (const size of [32, 180, 192, 512]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(
      `<style>body{margin:0;background:${size === 32 ? "transparent" : "#193e32"}}svg{display:block}</style>${await readFile("public/favicon.svg", "utf8")}`,
    );
    await page.screenshot({
      omitBackground: size === 32,
      path: "public/icon-" + size + ".png",
    });
  }
} finally {
  await browser.close();
}
