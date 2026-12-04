// Browser tests for the web app in site/. Run:  npm test
// They drive a headless Chromium with the clock pinned to different dates, so the
// date-based locking can be checked without waiting for December.
const { chromium } = require("playwright");
const path = require("path");
const { serve } = require("../scripts/serve.js");
const PORT = 8765, BASE = "http://127.0.0.1:" + PORT + "/";
const results = [];
const ok = (name, cond, extra) => { results.push((cond ? "PASS " : "FAIL ") + name + (!cond && extra ? "  [" + String(extra).replace(/\s+/g, " ") + "]" : "")); };
async function ctx(browser, when, vp, scheme) {
  const c = await browser.newContext({ viewport: vp, colorScheme: scheme || "light", reducedMotion: "reduce", acceptDownloads: true });
  const p = await c.newPage();
  p.on("pageerror", e => results.push("FAIL page error: " + e.message));
  await p.clock.install({ time: new Date(when) });
  return { c, p };
}
(async () => {
  const server = await serve(path.join(__dirname, "..", "site"), PORT);
  const browser = await chromium.launch();
  // 1. December 4 on a phone: welcome, start today, open the door
  let { c, p } = await ctx(browser, "2026-12-04T19:30:00", { width: 390, height: 844 });
  await p.goto(BASE); await p.waitForSelector("#starts");
  ok("welcome shows two start options on Dec 4", (await p.locator("#starts button").count()) === 2, await p.locator("#starts").innerText());
  await p.click('[data-start="4"]'); await p.waitForSelector("#doors");
  ok("start today gives 22 doors", (await p.locator("#doors li").count()) === 22);
  ok("one ready door, rest locked", (await p.locator(".door.ready").count()) === 1 && (await p.locator(".door.locked").count()) === 21);
  await p.click('[data-locked="12"]', { force: true });
  ok("locked door explains itself", (await p.locator("#calmsg").innerText()).includes("December 12"));
  await p.click("#tonight"); await p.waitForSelector("#dayview", { state: "attached" });
  ok("day view route", p.url().endsWith("#day-4"), p.url());
  const name4 = await p.locator(".card h1").innerText();
  await p.click("text=Back to the calendar"); await p.waitForSelector("#doors");
  ok("door 4 now open with its name", (await p.locator(".door.open .nm").innerText()) === name4, name4);
  await p.goto(BASE + "#day-20"); await p.waitForSelector("#doors");
  ok("future day by URL is refused", (await p.locator("#calmsg").innerText()).includes("December 20") && (await p.locator(".door.open").count()) === 1);
  await p.reload(); await p.waitForSelector("#doors");
  ok("progress survives reload", (await p.locator(".door.open").count()) === 1);
  // gold star carried into the full list
  await p.goto(BASE + "#names"); await p.waitForSelector("#list");
  ok("gold star in all names", (await p.locator("#list a.done").count()) === 1);
  ok("all names has back link to calendar", (await p.locator(".back").innerText()).includes("Advent calendar"));
  // next day: door 5 unlocks
  await p.goto(BASE + "#advent"); await p.waitForSelector("#doors");
  await p.clock.setFixedTime(new Date("2026-12-05T00:00:30")); await p.clock.runFor(31000);
  await p.waitForFunction(() => document.querySelectorAll(".door.ready").length === 1 && document.querySelector(".door.ready").dataset.day === "5");
  ok("door 5 unlocks after midnight without reload", true);
  const share = await p.evaluate(() => shareUrl());
  // reset flow
  await p.click("#startover"); await p.waitForSelector("#yesreset");
  await p.click("#noreset"); ok("cancel keeps calendar", (await p.locator("#doors li").count()) === 22);
  await p.click("#startover"); await p.check("#alsostars"); await p.click("#yesreset"); await p.waitForSelector("#starts");
  ok("reset clears calendar and stars", await p.evaluate(() => localStorage.getItem("names-of-christ-advent") === null && localStorage.getItem("names-of-christ-opened") === "[]"));
  // join link on a clean device gives the same names
  await p.goto(share); await p.waitForSelector("#doors");
  ok("join link creates the shared calendar", (await p.locator("#doors li").count()) === 22 && (await p.evaluate(() => shareUrl())) === share, share);
  await p.click('.door[data-day="4"]'); await p.waitForSelector("#dayview", { state: "attached" });
  ok("shared calendar has the same name on Dec 4", (await p.locator(".card h1").innerText()) === name4);
  // join with a different existing calendar asks first
  await p.goto(BASE + "#join-2026-1-abcd23"); await p.waitForSelector("#usejoin");
  ok("join asks before replacing", true);
  await p.click("#usejoin"); await p.waitForSelector("#doors");
  ok("join replaced calendar with 25 doors", (await p.locator("#doors li").count()) === 25);
  await c.close();

  // 2. Start from December 1 on Dec 4, narrow phone, open a few, light + dark shots
  for (const scheme of ["light", "dark"]) {
    ({ c, p } = await ctx(browser, "2026-12-14T19:30:00", { width: 360, height: 780 }, scheme));
    await p.goto(BASE); await p.click('[data-start="1"]'); await p.waitForSelector("#doors");
    ok(scheme + ": 25 doors, 14 ready", (await p.locator("#doors li").count()) === 25 && (await p.locator(".door.ready").count()) === 14);
    for (const d of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12]) { await p.evaluate(d => openDay(d), d); }
    await p.evaluate(() => route());
    await p.waitForSelector(".door.open");
    // overflow check on open doors
    const over = await p.evaluate(() => [...document.querySelectorAll(".door.open")].filter(d => d.scrollHeight > d.clientHeight + 1 || d.scrollWidth > d.clientWidth + 1).map(d => d.getAttribute("aria-label")));
    ok(scheme + ": no door text overflow at 360", over.length === 0, over.join("; "));
    await c.close();
  }
  // worst case names: check every one of the 50 names fits in an open door at 360 and 320
  for (const w of [320, 360, 390]) {
    ({ c, p } = await ctx(browser, "2026-12-25T10:00:00", { width: w, height: 800 }));
    await p.goto(BASE); await p.click('[data-start="1"]'); await p.waitForSelector("#doors");
    const bad = await p.evaluate(() => {
      const out = []; const el = document.querySelector("#doors li"); 
      for (const e of D) {
        el.innerHTML = '<a class="door open" href="#">' + STAR + '<span class="nm">' + e.n + '</span><span class="num">25</span></a>';
        const d = el.firstChild, nm = d.querySelector(".nm");
        if (d.scrollHeight > d.clientHeight + 1 || nm.scrollWidth > d.clientWidth) out.push(e.n);
      }
      return out;
    });
    ok("all 50 names fit a door at " + w, bad.length === 0, bad.join("; "));
    await c.close();
  }
  // 3. Desktop
  ({ c, p } = await ctx(browser, "2026-12-14T19:30:00", { width: 1100, height: 900 }));
  await p.goto(BASE); await p.click('[data-start="1"]');
  for (const d of [1, 2, 3, 5, 8]) await p.evaluate(d => openDay(d), d);
  await p.evaluate(() => route());
  await c.close();
  // 4. Before December
  ({ c, p } = await ctx(browser, "2026-11-20T09:00:00", { width: 390, height: 844 }));
  await p.goto(BASE); ok("November: one setup option", (await p.locator("#starts button").count()) === 1, await p.locator("#starts").innerText());
  await p.click('[data-start="1"]'); await p.waitForSelector("#doors");
  ok("November: all locked with countdown", (await p.locator(".door.locked").count()) === 25 && (await p.locator("#cal").innerText()).includes("in 11 days"), await p.locator("#cal").innerText());
  await c.close();
  // 5. After Christmas
  ({ c, p } = await ctx(browser, "2026-12-27T09:00:00", { width: 390, height: 844 }));
  await p.goto(BASE); ok("Dec 27: one option", (await p.locator("#starts button").count()) === 1);
  await p.click('[data-start="1"]'); await p.waitForSelector("#doors");
  ok("Dec 27: all ready", (await p.locator(".door.ready").count()) === 25, await p.locator("#cal").innerText());
  await c.close();
  // 6. Next year keeps the old calendar open
  ({ c, p } = await ctx(browser, "2026-12-10T09:00:00", { width: 390, height: 844 }));
  await p.goto(BASE); await p.click('[data-start="10"]'); await p.waitForSelector("#doors");
  await p.clock.setFixedTime(new Date("2027-11-28T09:00:00")); await p.reload(); await p.waitForSelector("#doors");
  ok("next year: old calendar fully open with note", (await p.locator(".door.ready").count()) === 16 && (await p.locator("#cal").innerText()).includes("Advent 2026"), await p.locator("#cal").innerText());
  // old-style links still work
  await p.goto(BASE + "#savior"); await p.waitForSelector("#mark");
  ok("old name links still work", (await p.locator(".card h1").innerText()) === "Savior");
  await c.close();
  // 7. The printable cards can be downloaded from the home screen, the calendar, and the list
  ({ c, p } = await ctx(browser, "2026-12-04T19:30:00", { width: 390, height: 844 }));
  await p.goto(BASE); await p.waitForSelector("#starts");
  let [dl] = await Promise.all([p.waitForEvent("download"), p.click("text=Download the cards (PDF)")]);
  const file = await dl.path(), head = require("fs").readFileSync(file).subarray(0, 5).toString();
  ok("home screen downloads the cards PDF", dl.suggestedFilename() === "Names-of-Christ-cards.pdf" && head === "%PDF-", dl.suggestedFilename() + " " + head);
  await p.click('[data-start="4"]'); await p.waitForSelector("#doors");
  ok("calendar links to the cards PDF", (await p.locator('.foot a[href="names-of-christ-cards.pdf"]').count()) === 1);
  await p.goto(BASE + "#names"); await p.waitForSelector("#list");
  ok("all names links to the cards PDF", (await p.locator('.panel a[href="names-of-christ-cards.pdf"]').count()) === 1);
  await c.close();
  // 8. Music: a hymn to sing, a recording to listen to, both, or neither
  ({ c, p } = await ctx(browser, "2026-12-04T19:30:00", { width: 390, height: 844 }));
  await p.goto(BASE + "#savior"); await p.waitForSelector("#mark");
  ok("hymn with a recording: heading and both links", (await p.locator("#music h2").innerText()) === "Sing or listen" &&
    (await p.locator('#music a[href="https://www.churchofjesuschrist.org/study/manual/hymns/silent-night?lang=eng"]').count()) === 1 &&
    (await p.locator('#music a[href^="https://www.youtube.com/watch?v="]').count()) === 1, await p.locator("#music").innerText());
  await p.goto(BASE + "#king-of-kings"); await p.waitForSelector("#mark");
  ok("two pieces for one name", (await p.locator("#music .eyebrow").allInnerTexts()).join("|").toLowerCase() === "sing together|or listen" && (await p.locator("#music hr").count()) === 1, (await p.locator("#music .eyebrow").allInnerTexts()).join("|"));
  await p.goto(BASE + "#wonderful"); await p.waitForSelector("#mark");
  ok("recording only", (await p.locator("#music h2").innerText()) === "Listen together" && (await p.locator('#music a[href*="churchofjesuschrist.org"]').count()) === 0 && (await p.locator('#music a[href*="youtube.com"]').count()) === 1);
  await p.goto(BASE + "#bread-of-life"); await p.waitForSelector("#mark");
  ok("hymn only", (await p.locator("#music h2").innerText()) === "Sing together" && (await p.locator("#music a").count()) === 1);
  await p.goto(BASE + "#the-word"); await p.waitForSelector("#mark");
  ok("a name with no music has no music section", (await p.locator("#music").count()) === 0);
  const m = await p.evaluate(() => ({ withMusic: D.filter(e => e.m.length).length, badSing: D.flatMap(e => e.m).filter(x => x.u && !/^study\/(manual\/(hymns|childrens-songbook)|music\/hymns-for-home-and-church)\/[a-z0-9-]+$/.test(x.u)).length, badListen: D.flatMap(e => e.m).filter(x => x.y && !/^[\w-]{11}$/.test(x.y)).length }));
  ok("43 names have music and every link is well formed", m.withMusic === 43 && m.badSing === 0 && m.badListen === 0, JSON.stringify(m));
  await p.goto(BASE); await p.click('[data-start="4"]'); await p.waitForSelector("#doors");
  const hasMusic = await p.evaluate(() => entryFor(adv, 4).m.length > 0);
  await p.click("#tonight"); await p.waitForSelector("#dayview", { state: "attached" });
  ok("the calendar's study shows the same music", (await p.locator("#music").count()) === (hasMusic ? 1 : 0));
  await c.close();
  // 9. Talk links highlight the whole passage around the quote
  ({ c, p } = await ctx(browser, "2026-12-04T19:30:00", { width: 390, height: 844 }));
  await p.goto(BASE + "#savior"); await p.waitForSelector("#mark");
  const talk = () => p.locator("blockquote a.btn").getAttribute("href");
  ok("a run of paragraphs becomes a range that opens at its start", (await talk()) === "https://www.churchofjesuschrist.org/study/general-conference/2021/04/35oaks?lang=eng&id=p1-p6#p1", await talk());
  await p.goto(BASE + "#wonderful"); await p.waitForSelector("#mark");
  ok("out-of-order paragraphs become a list", (await talk()).endsWith("&id=p10,p17,p11,p12,p13,p14#p10"), await talk());
  await p.goto(BASE + "#the-everlasting-father"); await p.waitForSelector("#mark");
  ok("lettered paragraph ids work as a range", (await talk()).endsWith("&id=p_hMmFY-p_jY6Wx#p_hMmFY"), await talk());
  await p.goto(BASE + "#advocate"); await p.waitForSelector("#mark");
  ok("a talk with no paragraph id keeps its plain link", !(await talk()).includes("id=") && !(await talk()).includes("#"), await talk());
  const g = await p.evaluate(() => ({ withPassage: D.filter(e => e.g).length, noQuoteId: D.filter(e => e.g && !e.p).length,
    outside: D.filter(e => e.g && /^p\d+-p\d+$/.test(e.g) && /^p\d+$/.test(e.p)).filter(e => { const [a, b] = e.g.split("-").map(s => Number(s.slice(1))), q = Number(e.p.slice(1)); return q < a || q > b; }).map(e => e.n),
    listMissing: D.filter(e => e.g && e.g.includes(",") && !e.g.split(",").includes(e.p)).map(e => e.n) }));
  ok("47 names have a passage and each contains its quoted paragraph", g.withPassage === 47 && g.noQuoteId === 0 && g.outside.length === 0 && g.listMissing.length === 0, JSON.stringify(g));
  await c.close();
  await browser.close(); server.close();
  console.log(results.join("\n"));
  const failed = results.filter(r => r.startsWith("FAIL")).length;
  console.log("\n" + (results.length - failed) + " passed, " + failed + " failed");
  process.exit(failed ? 1 : 0);
})().catch(e => { console.log(results.join("\n")); console.error(e); process.exit(1); });
