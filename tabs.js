document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("code-tabs").forEach(tabsBlock => {
    const tabs = tabsBlock.querySelectorAll("code-tab");
    const buttonsDiv = document.createElement("div");
    buttonsDiv.className = "tab-buttons";

    tabs.forEach((tab, idx) => {
      const name = tab.dataset.tab || `Tab ${idx+1}`;
      const btn = document.createElement("button");
      btn.textContent = name;
      btn.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        buttonsDiv.querySelectorAll("button").forEach(b => b.classList.remove("active"));
        tab.classList.add("active");
        btn.classList.add("active");
      });
      buttonsDiv.appendChild(btn);
      if (idx === 0) {
        tab.classList.add("active");
        btn.classList.add("active");
      }
    });

    tabsBlock.insertBefore(buttonsDiv, tabsBlock.firstChild);
  });
});
