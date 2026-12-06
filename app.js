const KEY = "reactboost-free-v1";
const $ = (id) => document.getElementById(id);
let records = load();

function load() {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); }
  catch { return []; }
}
function save() { localStorage.setItem(KEY, JSON.stringify(records)); }
function validFacebookUrl(value) {
  try {
    const url = new URL(value);
    return ["facebook.com", "www.facebook.com", "m.facebook.com", "fb.watch"].includes(url.hostname);
  } catch { return false; }
}
function render() {
  $("total").textContent = records.reduce((sum, item) => sum + item.count, 0).toLocaleString();
  $("posts").textContent = new Set(records.map(item => item.url)).size.toLocaleString();
  const list = $("entries");
  list.replaceChildren();
  if (!records.length) {
    const empty = document.createElement("p");
    empty.className = "empty"; empty.textContent = "No activity recorded yet.";
    list.append(empty); return;
  }
  [...records].reverse().forEach(item => {
    const card = document.createElement("article"); card.className = "entry";
    const head = document.createElement("div"); head.className = "entry-head";
    const type = document.createElement("span"); type.textContent = item.reaction;
    const amount = document.createElement("strong"); amount.textContent = "+" + item.count;
    head.append(type, amount);
    const link = document.createElement("a"); link.href = item.url; link.target = "_blank";
    link.rel = "noopener noreferrer"; link.textContent = "Open Facebook post ↗";
    const date = document.createElement("small"); date.textContent = new Date(item.createdAt).toLocaleString();
    card.append(head, link, date); list.append(card);
  });
}
$("addBtn").addEventListener("click", () => {
  const url = $("postUrl").value.trim();
  const count = Number($("count").value);
  if (!validFacebookUrl(url)) {
    $("message").textContent = "Please enter a valid Facebook post link.";
    $("message").style.color = "#b42318"; return;
  }
  if (!Number.isSafeInteger(count) || count < 1) {
    $("message").textContent = "Enter a whole number greater than zero.";
    $("message").style.color = "#b42318"; return;
  }
  records.push({url, count, reaction: $("reaction").value, createdAt: Date.now()});
  save(); render();
  $("message").textContent = "Entry added to your local tracker.";
  $("message").style.color = "#147d42";
  $("count").value = "1";
});
$("clearBtn").addEventListener("click", () => {
  if (!records.length || !confirm("Clear all locally saved tracker history?")) return;
  records = []; save(); render(); $("message").textContent = "Tracker history cleared.";
});
render();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
}
