// Synthetic observations for interaction design, not laboratory data.
const studies = [
  { name: "Detector response", series: [15.2, 25.5, 47.1, 54.2, 52.6, 68.4, 77.1, 85.2, 89.7] },
  { name: "Detector calibration", series: [10.2, 20.3, 29.8, 38.5, 51.4, 61.7, 70.4, 79.9, 90.2] }
];
const $ = selector => document.querySelector(selector);
const svg = $("#chart");
const limit = 80;
let series = studies[0].series;
let active = 5;
let style = "line";
const input = index => (index + 1) * 10;
const trial = index => "T-" + String(index + 1).padStart(2, "0");
const margin = value => (limit - value).toFixed(1);
const status = value => value > limit ? "Over limit" : "In range";

function switchGroup(selector, onChange) {
  document.querySelectorAll(selector).forEach((button, index, buttons) => {
    button.onclick = () => {
      for (const sibling of buttons) sibling.setAttribute("aria-pressed", String(sibling === button));
      button.parentElement.style.setProperty("--shift", index * 100 + "%");
      onChange(button.dataset);
    };
  });
}

function plot() {
  const width = svg.clientWidth, height = svg.clientHeight;
  if (width < 70) return;
  const x = i => 42 + (width - 58) * i / (series.length - 1);
  const y = v => 14 + (height - 48) * (1 - v / 100);
  svg.replaceChildren();
  const add = (tag, props, text) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(props)) node.setAttribute(key, value);
    if (text !== undefined) node.textContent = text;
    svg.append(node);
  };
  for (let value = 0; value <= 100; value += 20) {
    add("line", { x1: 42, x2: width - 16, y1: y(value), y2: y(value),
      stroke: value === limit ? "var(--ps-warning)" : "var(--ps-line)",
      "stroke-dasharray": value === limit ? "5 4" : "0" });
    add("text", { x: 31, y: y(value) + 4, "text-anchor": "end" }, value);
  }
  const points = series.map((value, i) => x(i) + "," + y(value)).join(" ");
  if (style === "line") add("polyline", { points, fill: "none", stroke: "var(--ps-accent)", "stroke-width": 2 });
  add("line", { x1: x(active), x2: x(active), y1: y(0), y2: y(100), stroke: "var(--ps-muted)", "stroke-dasharray": "3 4" });
  series.forEach((value, i) => {
    const stroke = value > limit ? "var(--ps-warning)" : "var(--ps-accent)";
    add("circle", { cx: x(i), cy: y(value), r: active === i ? 6 : 3,
      stroke, "stroke-width": 2, fill: active === i ? stroke : "var(--ps-surface)" });
    if (width > 400 || i % 2 === 0) add("text", {
      x: x(i), y: height - 10, "text-anchor": "middle"
    }, input(i) + "%");
  });
}

function select(index) {
  active = index;
  $("#signal").textContent = series[index].toFixed(1) + " mV";
  $("#cursor").value = index;
  $("#cursor").setAttribute("aria-valuetext", input(index) + "% input, " + $("#signal").textContent);
  Array.from($("tbody").rows).forEach((row, i) => {
    row.setAttribute("aria-current", String(i === index));
    row.querySelector("button").setAttribute("aria-pressed", String(i === index));
  });
  plot();
}

function study(index) {
  series = studies[index].series;
  $("h1").textContent = studies[index].name;
  $("#count").textContent = series.length + " trials";
  $("tbody").replaceChildren();
  series.forEach((v, i) => {
    const row = $("tbody").insertRow();
    const label = document.createElement("th");
    label.scope = "row";
    const choose = document.createElement("button");
    choose.textContent = trial(i);
    label.append(choose);
    row.append(label);
    for (const text of [input(i), v.toFixed(1), margin(v)]) row.insertCell().textContent = text;
    const state = document.createElement("span");
    state.className = v > limit ? "state warn" : "state";
    const icon = new Image();
    icon.alt = "";
    icon.src = v > limit ? "vendor/TriangleAlert.svg" : "vendor/Check.svg";
    state.append(icon, status(v));
    row.insertCell().append(state);
    row.onclick = () => select(i);
  });
  select(active);
}

switchGroup("[data-mode]", item => { document.body.dataset.theme = item.mode; });
switchGroup("[data-view]", item => { style = item.view; plot(); });
switchGroup("[data-set]", item => study(Number(item.set)));
$("#cursor").oninput = event => select(Number(event.target.value));
$("#export").onclick = () => {
  const rows = ["Trial,Input (%),Signal (mV),Margin (mV),Status",
    ...series.map((v, i) => [trial(i), input(i), v.toFixed(1), margin(v), status(v)].join(","))];
  const link = document.createElement("a");
  link.download = $("h1").textContent.toLowerCase().replaceAll(" ", "-") + "-sample.csv";
  link.href = URL.createObjectURL(new Blob([rows.join("\r\n")], { type: "text/csv" }));
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
study(0);
new ResizeObserver(plot).observe(svg);
