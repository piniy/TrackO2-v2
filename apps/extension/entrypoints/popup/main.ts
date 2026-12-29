import { countries } from "../../../web/src/lib/science/calculator";
import { accountOf, recordsOf, siteOrigin } from "../../src/account";
import { todayTotals } from "../../src/record";

const element = (id: string) => document.getElementById(id)!;
// Chrome picks the texts from the browser language; numbers and country names follow it.
const locale = browser.i18n.getMessage("@@ui_locale").replace("_", "-");
const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 3 });
const names = new Intl.DisplayNames([locale], { type: "region" });
const text = (key: string, value?: number) =>
  browser.i18n.getMessage(key as Parameters<typeof browser.i18n.getMessage>[0], value === undefined ? undefined : number.format(value));
document.documentElement.lang = locale;
for (const node of document.querySelectorAll<HTMLElement>("[data-i18n]")) node.textContent = text(node.dataset.i18n!);
const select = element("country") as HTMLSelectElement;

const options = countries.map(({ code, region }) => new Option((region && names.of(region)) || code, code));
select.append(...options.sort((a, b) => a.text.localeCompare(b.text, locale)));
select.addEventListener("change", () => void browser.storage.local.set({ country: select.value }));

(element("signin") as HTMLAnchorElement).href = `${siteOrigin}/masuk`;

async function render() {
  const stored = await browser.storage.local.get(null);
  const account = accountOf(stored);
  element("signed-out").hidden = account !== null;
  element("usage").hidden = account === null;
  const totals = todayTotals(recordsOf(stored), Date.now());
  select.value = (stored.country as string) ?? "IDN";
  element("count").textContent = number.format(totals.count);
  element("energy").textContent = `${number.format(totals.energy)} Wh`;
  element("carbon").textContent = `${number.format(totals.carbon)} gCO₂e`;
  element("notes").textContent = [
    totals.approximated && text("approximated", totals.approximated),
    totals.lowerBound && text("lowerBound", totals.lowerBound),
    totals.partial && text("partial", totals.partial),
  ].filter(Boolean).join(" · ");
  element("failed").hidden = !stored.failed;
}

browser.storage.onChanged.addListener(() => void render());
void render();
