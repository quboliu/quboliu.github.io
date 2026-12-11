document.addEventListener("astro:page-load", () => {
  const chinese = document.documentElement.lang.startsWith("zh");
  const copy = chinese ? "复制" : "Copy";
  for (const pre of document.querySelectorAll("main pre")) {
    if (!(pre instanceof HTMLElement) || pre.parentElement?.classList.contains("code-block")) continue;
    const code = pre.querySelector("code");
    const languageClass = [...pre.classList, ...(code?.classList ?? [])]
      .find(name => /^(?:lang|language)-/.test(name));
    pre.dataset.language ||= code?.dataset.language || languageClass?.replace(/^(?:lang|language)-/, "") || "text";

    const wrapper = document.createElement("div");
    wrapper.className = "code-block";
    pre.before(wrapper);
    pre.tabIndex = 0;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-code";
    button.textContent = copy;
    button.setAttribute("aria-label", chinese ? "复制代码" : "Copy code");
    button.addEventListener("click", async () => {
      await navigator.clipboard.writeText((code ?? pre).textContent ?? "");
      button.textContent = chinese ? "已复制" : "Copied";
      window.setTimeout(() => { button.textContent = copy; }, 1000);
    });
    wrapper.append(pre, button);
  }
});
