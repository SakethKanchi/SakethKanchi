// Browser checks against the static export on :3100.
//   pnpm build && (cd out && python3 -m http.server 3100)
//   pnpm qa            set CHROMIUM_PATH if Playwright's own browser is not installed
const { chromium } = require("playwright-core");

const BASE = "http://localhost:3100";
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://saketh.is-a.dev";
const PROJECTS = {
  parley: ["https://github.com/SakethKanchi/parley", "https://sakethkanchi.github.io/parley-landing/"],
  tracker: ["https://github.com/SakethKanchi/tracker", "https://pypi.org/project/ai-quota-tracker/"],
  "kitty-vscode-theme": ["https://marketplace.visualstudio.com/items?itemName=SakethKanchi.kitty-vscode-theme"],
  "drive-rag": ["https://github.com/SakethKanchi/drive-rag"],
  "multiple-disease-prediction": ["https://github.com/SakethKanchi/Multiple_Disease_Prediction"],
};
const VIEWPORTS = [
  [320, 568], [360, 740], [390, 844], [430, 932], [844, 390],
  [768, 1024], [1024, 768], [1280, 720], [1440, 900], [1920, 1080],
];

let failed = 0;
let total = 0;
function check(name, pass, detail = "") {
  total++;
  if (!pass) failed++;
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${!pass && detail ? `  (${detail})` : ""}`);
}

// Every text node's color against the nearest opaque background. Text over the hero photo is skipped.
function lowContrast() {
  const canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgba = (css) => {
    canvas.clearRect(0, 0, 1, 1);
    canvas.fillStyle = css;
    canvas.fillRect(0, 0, 1, 1);
    return [...canvas.getImageData(0, 0, 1, 1).data];
  };
  const lum = ([r, g, b]) =>
    [r, g, b]
      .map((v) => v / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const bad = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!walker.currentNode.data.trim() || el.closest("script, #top, .sr-only") || !el.checkVisibility()) continue;
    let bg = el;
    while (bg && rgba(getComputedStyle(bg).backgroundColor)[3] < 255) bg = bg.parentElement;
    const style = getComputedStyle(el);
    const [a, b] = [lum(rgba(style.color)), lum(rgba(getComputedStyle(bg ?? document.body).backgroundColor))];
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const size = parseFloat(style.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
    if (ratio < (large ? 3 : 4.5)) bad.add(`${ratio.toFixed(2)} "${walker.currentNode.data.trim().slice(0, 30)}"`);
  }
  return [...bad];
}

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  const errors = [];
  const open = async (options, path = "/") => {
    const context = await browser.newContext(options);
    const page = await context.newPage();
    // Vercel serves this script; a local file server does not.
    await page.route("**/_vercel/**", (route) => route.fulfill({ contentType: "text/javascript", body: "" }));
    page.on("console", (m) => m.type() === "error" && errors.push(`${path}: ${m.text()}`));
    page.on("pageerror", (e) => errors.push(`${path}: ${e.message}`));
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    return page;
  };
  const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
  const paths = ["/", ...Object.keys(PROJECTS).map((slug) => `/projects/${slug}/`)];

  // Layout at every size, on every page
  for (const [width, height] of VIEWPORTS) {
    const page = await open({ viewport: { width, height }, isMobile: width < 900, hasTouch: width < 900 });
    const problems = [];
    for (const path of paths) {
      if (path !== "/") await page.goto(BASE + path, { waitUntil: "networkidle" });
      const wide = await page.evaluate(() => {
        const max = document.documentElement.clientWidth;
        return [...document.querySelectorAll("body *")]
          .filter((el) => el.checkVisibility() && el.getBoundingClientRect().right > max + 1 && !el.closest("[data-slot=table-container], .overflow-hidden"))
          .map((el) => `${el.tagName}.${String(el.className).slice(0, 40)}`)
          .slice(0, 3);
      });
      if (wide.length) problems.push(`${path} ${wide}`);
    }
    check(`${width}x${height}: nothing runs off the side of any page`, !problems.length, problems.join("; "));
    await page.context().close();
  }

  // Phone
  {
    const page = await open(phone);
    const small = await page.evaluate(() =>
      [...document.querySelectorAll("a, button")]
        .filter((el) => el.checkVisibility() && !el.matches(".sr-only"))
        .map((el) => [el.textContent.trim() || el.ariaLabel, el.getBoundingClientRect()])
        .filter(([, r]) => r.height < 44 || r.width < 44)
        .map(([name, r]) => `${name} ${Math.round(r.width)}x${Math.round(r.height)}`),
    );
    check("phone: every link and button is at least 44px", !small.length, small.join("; "));

    const cta = await page.getByRole("link", { name: "See the work" }).boundingBox();
    check("phone: main button is on the first screen", cta && cta.y + cta.height <= 844, JSON.stringify(cta));

    const menu = page.getByRole("button", { name: "Open menu" });
    const dialog = page.getByRole("dialog");
    for (const [name, id] of [["Work", "work"], ["Certifications", "certifications"], ["Contact", "contact"]]) {
      await menu.tap();
      await dialog.getByRole("link", { name, exact: true }).tap();
      await dialog.waitFor({ state: "hidden" });
      await page.waitForTimeout(2200);
      const top = await page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top);
      const scrollable = await page.evaluate(() => getComputedStyle(document.documentElement).overflowY !== "hidden" && getComputedStyle(document.body).overflowY !== "hidden");
      check(`phone: menu closes and lands on ${name}`, top >= 0 && top < 200 && scrollable, `top=${top} scrollable=${scrollable}`);
    }
    await menu.tap();
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    check("phone: Escape closes the menu and returns focus", await menu.evaluate((el) => el === document.activeElement));
    await page.context().close();
  }
  {
    const page = await open(phone, "/projects/tracker/");
    await page.getByRole("button", { name: "Open menu" }).tap();
    await page.getByRole("dialog").getByRole("link", { name: "Experience" }).tap();
    await page.waitForURL("**/#experience");
    await page.waitForTimeout(2200);
    const top = await page.locator("#experience").evaluate((el) => el.getBoundingClientRect().top);
    check("phone: menu works from a project page", top >= 0 && top < 200, `top=${top}`);
    await page.context().close();
  }

  // Desktop behavior and content
  {
    const page = await open({ viewport: { width: 1440, height: 900 } });
    await page.keyboard.press("Tab");
    check("skip link is first in the tab order", (await page.evaluate(() => document.activeElement.getAttribute("href"))) === "#main");
    check("one h1", (await page.locator("h1").count()) === 1);
    check("header, nav, main, footer landmarks", (await page.locator("header, nav[aria-label=Sections], main#main, footer").count()) === 4);

    for (const [slug, links] of Object.entries(PROJECTS)) {
      const hrefs = await page.locator("article", { has: page.locator(`a[href*="/projects/${slug}"]`) }).locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
      check(`work: ${slug} keeps all its links`, links.every((l) => hrefs.includes(l)), hrefs.join(" "));
    }
    const plain = await page.locator("#skills [data-slot=badge]:not(:has(img, svg))").allInnerTexts();
    check("skills: every item has an icon", !plain.length, plain.join(", "));
    await page.mouse.move(700, 500);
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(80);
    const early = await page.evaluate(() => scrollY);
    await page.waitForTimeout(1500);
    const settled = await page.evaluate(() => scrollY);
    check("scrolling eases instead of jumping", early < settled * 0.8 && settled > 500, `${early} then ${settled}`);
    check("certifications: four with badge art", (await page.locator("#certifications li img").count()) === 4);

    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 60));
      }
    });
    await page.waitForLoadState("networkidle");
    const broken = await page.evaluate(() => [...document.images].filter((i) => i.checkVisibility() && (!i.complete || !i.naturalWidth)).map((i) => i.src));
    check("every image loads", !broken.length, broken.join(" "));

    await page.locator("#job-sidequest").evaluate((el) => window.scrollTo({ top: el.offsetTop + el.offsetParent.offsetTop - 200, behavior: "instant" }));
    await page.waitForTimeout(300);
    await page.locator("#job-sidequest").evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await page.waitForTimeout(400);
    check("experience: index follows the visible job", (await page.locator('[aria-label=Jobs] [aria-current]').innerText()).startsWith("SideQuest"));

    const dark = await page.evaluate(lowContrast);
    check("dark: all text meets AA contrast", !dark.length, dark.join("; "));
    await page.getByRole("button", { name: "Switch color theme" }).click();
    await page.reload({ waitUntil: "networkidle" });
    check("light theme survives a reload", (await page.evaluate(() => document.documentElement.dataset.theme)) === "light");
    const light = await page.evaluate(lowContrast);
    check("light: all text meets AA contrast", !light.length, light.join("; "));
    await page.context().close();
  }

  // Reduced motion
  {
    const page = await open({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    check("reduced motion: the hero light does not flicker", (await page.locator("#top img").evaluate((el) => getComputedStyle(el).animationName)) === "none");
    const scenes = await page.locator("#work [data-scene]").evaluateAll((els) => els.map((el) => getComputedStyle(el).transform));
    check("reduced motion: project photos do not zoom", scenes.length === 5 && scenes.every((v) => v === "none"), scenes.join(" "));
    await page.context().close();
  }

  // Domain, resume, project pages
  {
    const page = await open({});
    const meta = await page.evaluate(() => ({
      canonical: document.querySelector("link[rel=canonical]").href,
      og: document.querySelector("meta[property='og:url']").content,
      image: document.querySelector("meta[property='og:image']").content,
    }));
    check("canonical, og:url and og:image use the site domain", Object.values(meta).every((v) => v.startsWith(SITE)), JSON.stringify(meta));
    const sitemap = await (await page.request.get(`${BASE}/sitemap.xml`)).text();
    const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    const direct = await Promise.all(urls.map((u) => page.request.get(u.replace(SITE, BASE), { maxRedirects: 0 })));
    check("every sitemap URL is a page, not a redirect", urls.length === 6 && direct.every((r) => r.status() === 200), urls.join(" "));
    const resume = await page.request.get(`${BASE}/resume.pdf`);
    check("resume.pdf is served", resume.ok() && (await resume.body()).subarray(0, 4).toString() === "%PDF");
    for (const slug of Object.keys(PROJECTS)) {
      await page.goto(`${BASE}/projects/${slug}/`, { waitUntil: "networkidle" });
      const ok = (await page.locator("h1").count()) === 1 && (await page.locator("section[aria-label]").count()) >= 4 && !(await page.evaluate(lowContrast)).length;
      check(`project page ${slug} is complete and readable`, ok);
      const share = await page.evaluate(() => {
        const get = (s) => document.querySelector(s).content;
        return { url: get("meta[property='og:url']"), og: get("meta[property='og:title']"), tw: get("meta[name='twitter:title']"), image: get("meta[property='og:image']") };
      });
      const card = await page.request.get(share.image.replace(SITE, BASE));
      check(
        `project page ${slug} has its own link preview`,
        share.url === `${SITE}/projects/${slug}/` && share.og === share.tw && !share.tw.startsWith("Saketh") &&
          card.headers()["content-type"] === "image/jpeg" && (await card.body()).length < 300_000,
        JSON.stringify(share),
      );
    }
    await page.context().close();
  }

  check("no console errors on any page", !errors.length, [...new Set(errors)].slice(0, 4).join("; "));
  await browser.close();
  console.log(`\n${total - failed}/${total} passed`);
  process.exit(failed ? 1 : 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(2);
});
