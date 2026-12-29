const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");

// Run with Playwright Chromium and the unpacked build. No live accounts or requests.
async function run() {
  const ext = path.resolve(process.argv[2] || ".output/chrome-mv3");
  const ctx = await chromium.launchPersistentContext("", {
    channel: "chromium", executablePath: process.env.CHROME_PATH, headless: true,
    args: ["--disable-extensions-except=" + ext, "--load-extension=" + ext],
  });
  try {
    const worker = ctx.serviceWorkers()[0] || await ctx.waitForEvent("serviceworker");
    await worker.evaluate(() => chrome.storage.local.set({account: "demo"}));
    const stream = [null, ["c_1","r_1"], null, null, [["rc_1",["Network"],null,null,null,null,null,null,[2]]]];
    await ctx.route(/^https?:/, async route => {
      if (route.request().method() === "POST") {
        await new Promise(resolve => setTimeout(resolve, 1600));
        return route.fulfill({body: JSON.stringify([["wrb.fr",null,JSON.stringify(stream)]]) + "\n"});
      }
      return route.fulfill({contentType:"text/html", body:'<main></main><rich-textarea><div contenteditable="true">demo</div></rich-textarea><button class="send-button">Send</button>'});
    });
    const p = await ctx.newPage();
    await p.goto("https://gemini.google.com/app");
    const popup = await ctx.newPage();
    await popup.goto(new URL("popup.html",worker.url()).href);
    const check = async n => {
      await p.waitForTimeout(1200);
      assert.equal(await popup.locator("#count").innerText(),String(n));
    };
    const add = () => p.evaluate(() => document.querySelector("main").insertAdjacentHTML("beforeend",
      '<user-query>prompt</user-query><model-response><message-content>Answer</message-content></model-response>'));
    const finish = () => p.evaluate(() => document.querySelector("model-response:last-child").insertAdjacentHTML("beforeend",
      '<message-actions><button>Copy</button></message-actions>'));
    await add(); await finish(); await check(0);
    await p.click(".send-button"); await add(); await check(0);
    const current = p.locator("model-response").last();
    await current.evaluate(el => el.setAttribute("aria-busy","true"));
    await finish(); await check(0);
    await current.evaluate(el => el.removeAttribute("aria-busy"));
    await check(1);
    await finish(); await check(1);
    await p.press("[contenteditable]", "Enter");
    await p.evaluate(() => { void fetch("/_/BardChatUi/data/assistant.lamda.BardFrontendService/StreamGenerate",{method:"POST"}); });
    await add(); await finish(); await check(1); await check(2);
    await p.press("[contenteditable]", "Enter"); await add(); await finish(); await check(3);
    await p.reload(); await add(); await finish(); await check(3);
    await worker.evaluate(() => chrome.storage.local.set({account: null}));
    await p.click(".send-button"); await add(); await finish(); await p.waitForTimeout(1200);
    await worker.evaluate(() => chrome.storage.local.set({account: "demo"}));
    await check(3);
    console.log("PASS history, unfinished, busy, completion, rerender, delayed network, repeated text, reload, signed out");
    await p.goto("https://claude.ai/new");
    await p.evaluate(() => {
      document.body.innerHTML = '<main></main><div class="ProseMirror" contenteditable="true">demo</div><button data-testid="send-button">Send</button>';
    });
    const claude = id => p.evaluate(id => {
      document.querySelector("main").insertAdjacentHTML("beforeend",
        '<div data-turn-key="'+id+'-hub-reply"><div class="font-claude-response">Answer</div><button aria-label="Copy">Copy</button></div>');
    }, id);
    await claude("history"); await check(3);
    await p.click('[data-testid="send-button"]');
    await p.evaluate(() => {
      history.pushState({}, "", "/chat/example");
      document.querySelector("main").insertAdjacentHTML("beforeend", '<button aria-label="Stop response">Stop</button>');
    });
    await claude("new"); await check(3);
    await p.locator('[aria-label="Stop response"]').evaluate(el => el.remove());
    await check(4);
    await claude("rerender"); await check(4);
    await p.press(".ProseMirror", "Enter");
    await claude("second"); await check(5);
    // Short Connect frames using the schema in timeline.test.ts (all lengths < 128).
    const field = (n, bytes) => [8*n+2, bytes.length, ...bytes];
    const frame = data => {
      const payload = field(1,field(1,data));
      return [0,0,0,0,payload.length,...payload];
    };
    const network = async parent => {
      const msg = [...field(1,[65]),24,2,...field(11,Buffer.from(parent))];
      const group = [...field(1,[66]),...field(2,[65])];
      const block = [...field(1,[67]),...field(2,[66]),...field(9,[68]),...field(10,[8,2])];
      const body = Buffer.from([
        ...frame([...field(3,msg),...field(4,group),...field(5,block)]),
        ...frame(field(3,[...msg,48,1])),
      ]);
      await p.route("**/StreamTimeline", r => r.fulfill({body}), {times:1});
      await p.evaluate(async () => {
        const res = await fetch("/claudeai-rpc/anthropic.bard.api.v1alpha.ConversationService/StreamTimeline",{method:"POST"});
        await res.arrayBuffer();
      });
    };
    await network("new"); await check(5);
    await p.press(".ProseMirror", "Enter");
    await network("early"); await check(6);
    await claude("early"); await check(6);
    console.log("PASS Claude late and early network deduplication");
    console.log("PASS Claude history, tool use, new chat, completion, rerender, keyboard");
  } finally { await ctx.close(); }
}
run();

