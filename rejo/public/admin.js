const box = document.getElementById("fields");
let biz;
const node = (tag, text) => { const e = document.createElement(tag); if (text) e.textContent = text; return e; };
function field(parent, label, obj, key, type = "text") {
  const wrap = node("label", label);
  const input = node(type === "area" ? "textarea" : "input");
  if (type !== "area") input.type = type;
  if (type === "number") { input.min = 0; input.step = 1; }
  input.value = obj[key]; input.required = true;
  input.oninput = () => { obj[key] = type === "number" ? Number(input.value) : input.value; };
  wrap.append(input); parent.append(wrap);
}
fetch("data/business.json", { cache: "no-store" }).then((r) => r.json()).then((b) => {
  biz = b;
  field(box, "Shop name", b, "name"); field(box, "Tagline", b, "tagline");
  for (const [group, title] of [["contact", "Contact"], ["delivery", "Delivery"], ["policies", "Policies"]]) {
    box.append(node("h2", title));
    for (const key of Object.keys(b[group])) field(box, key, b[group], key, "area");
  }
  box.append(node("h2", "Chatbot instructions")); field(box, "Style and behaviour", b, "botInstructions", "area");
  box.append(node("h2", "Products"));
  for (const p of b.products) {
    const row = node("div"); row.className = "row";
    field(row, "Name", p, "name"); field(row, "Price (₹)", p, "price", "number"); field(row, "Picture path", p, "image");
    for (const size of Object.keys(p.stockBySize)) field(row, `Stock: ${size}`, p.stockBySize, size, "number");
    box.append(row);
  }
});
document.getElementById("f").onsubmit = (e) => {
  e.preventDefault();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(biz, null, 2)], { type: "application/json" }));
  a.download = "business.json"; a.click();
};
