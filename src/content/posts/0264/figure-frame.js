// An opaque-origin frame keeps the original chart scripts and styles local to the figure.
const figure = document.querySelector("figure");
const tabs = figure.querySelector("[data-xf-tabs]");

function reportSize() {
  window.parent.postMessage({
    type: "infraai-figure-size",
    id: figure.id,
    height: document.body.getBoundingClientRect().height,
    caption: document.getElementById("cb-tab-b")?.getAttribute("aria-selected") === "true" ? 1 : 0,
  }, "*");
}

new ResizeObserver(reportSize).observe(document.body);
if (tabs) {
  new MutationObserver(reportSize).observe(tabs, {
    attributes: true,
    attributeFilter: ["aria-selected"],
    subtree: true,
  });
}
window.addEventListener("message", event => {
  if (event.source === window.parent && event.data === "measure-infraai-figure") reportSize();
});
reportSize();
