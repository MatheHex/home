(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const lead = $("#main-film");
  const cover = $(".cover");
  const back = $(".screen .close");
  const dialog = $("dialog");
  const player = $("dialog video");
  const captions = {
    scales: "星碎 · 三级尺度实验 · 无声",
    column: "星碎 · 巨构建筑 · 无声",
    arm: "星碎 · 合声近景研究 · 无声",
    return: "星碎 · 行星与舰队模拟",
    palace: "归潮 · 双章美术演示",
    flight: "归潮 · 飞舰巡游与走阵实录",
    duel: "花岛 · 曜萤花谷三首领连战",
    island: "花岛 · 五处空间漫游 · 无声"
  };
  const modified = e => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
  const stop = video => {
    video.pause();
    video.removeAttribute("src");
    video.load();
  };
  const play = (video, link) => {
    video.src = link.href;
    video.play().catch(() => { /* Native play control stays available. */ });
  };
  cover.addEventListener("click", e => {
    if (modified(e)) return;
    e.preventDefault();
    cover.hidden = true;
    back.hidden = lead.hidden = false;
    play(lead, cover);
    lead.focus({preventScroll:true});
  });
  back.addEventListener("click", () => {
    stop(lead);
    lead.hidden = back.hidden = true;
    cover.hidden = false;
    cover.focus({preventScroll:true});
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !dialog.open && !lead.hidden && !document.fullscreenElement) back.click();
  });
  lead.addEventListener("error", () => {
    if (lead.hasAttribute("src")) {
      back.click();
      location.assign(cover.href);
    }
  });
  let active;
  const heading = $("#film-title");
  const caption = $("#caption");
  function localize() {
    if (!active) return;
    const s = captions[active.dataset.film];
    heading.textContent = active.querySelector("strong").textContent;
    caption.textContent = window.MatheHexLocale?.lookup(s) || s;
  }
  for (const a of document.querySelectorAll("[data-film]")) {
    a.setAttribute("aria-haspopup", "dialog");
    a.addEventListener("click", e => {
      if (modified(e) || !dialog.showModal) return;
      e.preventDefault();
      lead.pause();
      active = a;
      localize();
      $(".film-footer a").href = a.href;
      dialog.showModal();
      play(player, a);
    });
  }
  window.addEventListener("mathehex:language", localize);
  $("dialog .close").onclick = () => dialog.close();
  dialog.addEventListener("click", e => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {stop(player);active = null});
  window.addEventListener("pagehide", () => {lead.pause();player.pause()});

  const list = $("#strips");
  const [up,down] = document.querySelectorAll(".step button");
  function sync() {
    up.disabled = list.scrollTop < 1;
    down.disabled = list.scrollHeight - list.scrollTop - list.clientHeight < 1;
  }
  for (const button of [up,down]) {
    button.addEventListener("click", () => {
      list.scrollBy({top:(button===up ? -1 : 1) * list.clientHeight * .83,
        behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth"});
    });
  }
  list.addEventListener("scroll",sync,{passive:true});
  window.addEventListener("mathehex:language",sync);
  if ("ResizeObserver" in window) new ResizeObserver(sync).observe(list);
  sync();

  const links = document.querySelectorAll(".ed-top nav a");
  function mark() {
    const hash = location.hash;
    let selected = "#xingsui";
    if (hash === "#more" || [...list.children].some(a => "#" + a.id === hash)) selected = "#more";
    else if (["#specials","#guichao","#starreflex","#huadao","#piano"].includes(hash)) selected = "#specials";
    for (const link of links) {
      if (link.hash === selected) link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    }
    if (hash === "#zhuxian") $("#zhuxian").open = true;
  }
  window.addEventListener("hashchange",mark);
  mark();
})();
