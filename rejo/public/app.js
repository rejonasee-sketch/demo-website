const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const history = [];

fetch("data/business.json").then((r) => r.json()).then((b) => {
  $("tagline").textContent = b.tagline;
  const cats = ["All", ...new Set(b.products.map((p) => p.category))];
  const draw = (cat) => {
    $("grid").replaceChildren(...b.products.filter((p) => cat === "All" || p.category === cat).map((p) => {
      const card = el("article", "card"), img = el("img"), body = el("div"), sizes = el("p", "sizes");
      img.src = p.image; img.alt = p.name;
      for (const [size, n] of Object.entries(p.stockBySize)) sizes.append(el("span", n > 0 ? "" : "out", size));
      const ask = el("button", "", "Ask about this");
      ask.onclick = () => { toggle(true); send(`Tell me about the ${p.name}`); };
      body.append(el("strong", "", p.name), el("span", "", p.tamilName), el("span", "price", "₹" + p.price), sizes, ask);
      card.append(img, body); return card;
    }));
    for (const btn of $("filters").children) btn.setAttribute("aria-pressed", btn.textContent === cat);
  };
  $("filters").append(...cats.map((c) => { const btn = el("button", "", c); btn.onclick = () => draw(c); return btn; }));
  draw("All");
  for (const [title, text] of [["Puducherry delivery", b.delivery.puducherry], ["Tamil Nadu delivery", b.delivery.tamilNadu], ["Returns", b.policies.returns], ["Payment", b.policies.payment]]) {
    const box = el("div"); box.append(el("strong", "", title), el("p", "", text)); $("details").append(box);
  }
  for (const line of [b.contact.address, b.contact.phone, b.contact.hours, "Demo store: products and prices are samples."]) $("contact").append(el("p", "", line));
});

function add(cls, text) { const m = el("div", "msg " + cls, text); $("log").append(m); $("log").scrollTop = $("log").scrollHeight; return m; }
function toggle(show) { $("chat").hidden = !show; $("open").setAttribute("aria-expanded", show); if (show) $("text").focus(); }
add("bot", "வணக்கம்! Hello! Ask me about our clothes, sizes, delivery or returns.");
$("open").onclick = () => toggle($("chat").hidden);
$("close").onclick = () => toggle(false);

let busy = false;
async function send(text) {
  if (busy || !text.trim()) return;
  busy = true; add("me", text); history.push({ role: "user", text });
  const wait = add("bot", "…");
  try {
    const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history.slice(-12) }) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.reply) throw new Error((data.error || "The chat server is not reachable.") + (data.code ? ` (code ${data.code})` : ""));
    wait.textContent = data.reply; history.push({ role: "assistant", text: data.reply });
  } catch (e) { wait.textContent = e.message; history.pop(); }
  busy = false; $("log").scrollTop = $("log").scrollHeight;
}
$("form").onsubmit = (e) => { e.preventDefault(); if (busy) return; const t = $("text").value; $("text").value = ""; send(t); };
