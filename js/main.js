/* =========================================================
   GOLDEN WOK — interactions
   ========================================================= */
const DATA = window.GW_DATA || {};
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const money = (n) => `${DATA.brand?.currency || "₹"}${Number(n || 0).toLocaleString("en-IN")}`;
const esc = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const state = {
  table: [],
  preorderOn: false,
  booking: { date: null, time: null, zone: null, guests: 2, name: "", phone: "" }
};

function makeImg(src, alt, cls, eager) {
  const img = new Image();
  img.src = src;
  img.alt = alt || "";
  img.loading = eager ? "eager" : "lazy";
  img.decoding = "async";
  if (cls) img.className = cls;
  return img;
}

let toastTimer;
function toast(message, ms = 3200) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-on"), ms);
}

/* ---------- modal ---------- */
let lastFocus = null;
function openModal() {
  const modal = $("#modal3d");
  if (!modal) return;
  lastFocus = document.activeElement;
  modal.hidden = false;
  document.body.classList.add("is-locked");
  const close = $(".modal__close", modal);
  if (close) close.focus();
}
function closeModal() {
  const modal = $("#modal3d");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.classList.remove("is-locked");
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

function initChrome() {
  document.addEventListener("click", (e) => {
    const action = e.target.closest("[data-action='book3d']");
    if (action) { e.preventDefault(); openModal(); }
    if (e.target.closest("[data-close-modal]")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  const head = $("#siteHead");
  const onScroll = () => head?.classList.toggle("is-stuck", window.scrollY > 48);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $("#burger");
  const menu = $("#mobileMenu");
  const setMenu = (open) => {
    if (!menu || !burger) return;
    menu.hidden = !open;
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("is-locked", open);
  };
  burger?.addEventListener("click", () => setMenu(menu.hidden));
  $$("a", menu || document.createElement("div")).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  window.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 1000) setMenu(false); });

  const links = $$(".nav__links a");
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach((s) => io.observe(s));
  }
}

/* ---------- open now + footer hours ---------- */
function parseMinutes(str) {
  const [h, m] = String(str).split(":").map(Number);
  return h * 60 + m;
}
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function openStatus() {
  const now = new Date();
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  for (const offset of [0, -1]) {
    const d = (day + offset + 7) % 7;
    const hours = DATA.hours?.[d];
    if (!hours || hours.closed) continue;
    const open = parseMinutes(hours.open);
    let close = parseMinutes(hours.close);
    if (close <= open) close += 1440;
    const local = mins + (offset === -1 ? 1440 : 0);
    if (local >= open && local < close) return { open: true, close: hours.close };
  }
  const todayHours = DATA.hours?.[day];
  if (todayHours && !todayHours.closed && mins < parseMinutes(todayHours.open)) {
    return { open: false, today: true, next: { day: "today", time: todayHours.open } };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const hours = DATA.hours?.[d];
    if (hours && !hours.closed) return { open: false, next: { day: DAYS[d], time: hours.open } };
  }
  return { open: false };
}

function initOpenPill() {
  const pill = $("#openPill");
  if (!pill) return;
  const status = openStatus();
  if (status.open) {
    pill.innerHTML = '<span class="dot" aria-hidden="true"></span> Open now · until ' + status.close;
    pill.classList.remove("is-closed");
  } else {
    const next = status.next ? `Opens ${status.next.day === "today" ? "today" : status.next.day} ${status.next.time}` : "Closed";
    pill.innerHTML = '<span class="dot" aria-hidden="true"></span> ' + next;
    pill.classList.add("is-closed");
  }
}

function initFooterHours() {
  const list = $("#footerHours");
  if (!list) return;
  const today = new Date().getDay();
  list.innerHTML = DAYS.map((day, i) => {
    const h = DATA.hours?.[i];
    const value = !h || h.closed ? "Closed" : `${h.open} – ${h.close}`;
    return `<li class="${i === today ? "is-today" : ""} ${!h || h.closed ? "is-closed" : ""}"><span>${DAYS_SHORT[i]}</span><span>${value}</span></li>`;
  }).join("");
}

function initTicker() {
  const track = $("#tickerTrack");
  if (!track) return;
  const items = DATA.ticker || [];
  const html = items.map((item) => `<span class="ticker__item">${esc(item)}</span>`).join("");
  track.innerHTML = html + html;
}

/* ---------- generic lazy decode ---------- */
function initLazy() {
  $$("img").forEach((img) => {
    if (!img.loading) img.loading = "lazy";
    img.decoding = "async";
  });
}
/* =========================================================
   HERO — rotating signature table
   ========================================================= */
let heroIndex = 0;
let heroTimer = null;
let heroPaused = false;
let dishPopTimer = null;

function ensureDishPop() {
  let pop = $(".dish-pop");
  if (pop) return pop;
  pop = document.createElement("div");
  pop.className = "dish-pop";
  pop.setAttribute("role", "dialog");
  pop.setAttribute("aria-label", "Dish details");
  pop.innerHTML = `
    <div class="dish-pop__head">
      <div><span data-pop-cat></span><h4 data-pop-name></h4></div>
      <button class="dish-pop__close" type="button" aria-label="Close dish details">×</button>
    </div>
    <div class="dish-pop__ings" data-pop-ings></div>
    <p data-pop-desc></p>`;
  document.body.appendChild(pop);
  $(".dish-pop__close", pop).addEventListener("click", () => pop.classList.remove("is-on"));
  document.addEventListener("click", (e) => {
    if (!pop.classList.contains("is-on")) return;
    if (e.target.closest(".dish-pop") || e.target.closest(".hero__plate") || e.target.closest("#viewDish")) return;
    pop.classList.remove("is-on");
  });
  return pop;
}

function showDishPop(dish) {
  const pop = ensureDishPop();
  $("[data-pop-cat]", pop).textContent = dish.category;
  $("[data-pop-name]", pop).textContent = dish.name;
  $("[data-pop-desc]", pop).textContent = dish.desc;
  $("[data-pop-ings]", pop).innerHTML = (dish.ingredients || [])
    .map((ing) => `<span aria-hidden="true">${ing}</span>`).join("");
  pop.classList.add("is-on");
  clearTimeout(dishPopTimer);
  dishPopTimer = setTimeout(() => pop.classList.remove("is-on"), 6500);
}

function setHero(index, announce) {
  const dishes = DATA.signature || [];
  if (!dishes.length) return;
  heroIndex = (index + dishes.length) % dishes.length;
  const dish = dishes[heroIndex];

  const name = $("#heroName");
  const desc = $("#heroDesc");
  const price = $("#heroPrice");
  const cat = $("#heroCat");
  const idx = $("#heroIndex");
  if (name) name.textContent = dish.name;
  if (desc) desc.textContent = dish.desc;
  if (price) price.textContent = money(dish.price);
  if (cat) cat.textContent = dish.category;
  if (idx) idx.textContent = `${String(heroIndex + 1).padStart(2, "0")} / ${String(dishes.length).padStart(2, "0")}`;

  $$(".hero__plate").forEach((plate, i) => plate.classList.toggle("is-active", i === heroIndex));
  $$(".hero__tick").forEach((tick, i) => tick.classList.toggle("is-active", i === heroIndex));
  if (announce) {
    const live = $("#heroName");
    if (live) live.setAttribute("aria-live", "polite");
  }
}

function startHeroTimer() {
  if (reducedMotion) return;
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    if (!heroPaused && !document.hidden) setHero(heroIndex + 1);
  }, 6500);
}

function initHero() {
  const wrap = $(".hero__table-wrap");
  const disc = $("#heroDisc");
  const dishes = DATA.signature || [];
  if (!disc) return;

  disc.innerHTML = "";
  dishes.forEach((dish, i) => {
    const a = (i / dishes.length) * Math.PI * 2 - Math.PI / 2;
    const x = 50 + 37.5 * Math.cos(a);
    const y = 50 + 37.5 * Math.sin(a);
    const plate = document.createElement("button");
    plate.type = "button";
    plate.className = "hero__plate";
    plate.style.setProperty("--x", `${x}%`);
    plate.style.setProperty("--y", `${y}%`);
    plate.title = `${dish.name} — ${money(dish.price)}`;
    plate.setAttribute("aria-label", `${dish.name}, ${money(dish.price)}`);
    plate.appendChild(makeImg(dish.img, dish.name, "", i === 0));
    const badge = document.createElement("span");
    badge.className = "hero__badge";
    badge.textContent = String(i + 1).padStart(2, "0");
    plate.appendChild(badge);
    plate.addEventListener("click", () => {
      setHero(i);
      showDishPop(dish);
    });
    disc.appendChild(plate);
  });

  const ticks = $("#heroTicks");
  if (ticks) {
    ticks.innerHTML = "";
    dishes.forEach((dish, i) => {
      const tick = document.createElement("button");
      tick.type = "button";
      tick.className = "hero__tick";
      tick.setAttribute("aria-label", `Show ${dish.name}`);
      tick.innerHTML = "<i></i>";
      tick.addEventListener("click", () => setHero(i));
      ticks.appendChild(tick);
    });
  }

  $("#heroPrev")?.addEventListener("click", () => setHero(heroIndex - 1));
  $("#heroNext")?.addEventListener("click", () => setHero(heroIndex + 1));
  $("#viewDish")?.addEventListener("click", () => showDishPop(dishes[heroIndex]));

  const hero = $(".hero");
  hero?.addEventListener("pointerenter", () => { heroPaused = true; });
  hero?.addEventListener("pointerleave", () => { heroPaused = false; });
  hero?.addEventListener("focusin", () => { heroPaused = true; });
  hero?.addEventListener("focusout", () => { heroPaused = false; });

  if (wrap) {
    let startX = null;
    let dragged = false;
    wrap.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".hero__plate")) return;
      startX = e.clientX;
      dragged = false;
      wrap.setPointerCapture?.(e.pointerId);
    });
    wrap.addEventListener("pointermove", (e) => {
      if (startX === null) return;
      const delta = e.clientX - startX;
      if (Math.abs(delta) > 55) {
        setHero(heroIndex + (delta > 0 ? -1 : 1));
        startX = e.clientX;
        dragged = true;
      }
    });
    const endDrag = () => { startX = null; setTimeout(() => { dragged = false; }, 40); };
    wrap.addEventListener("pointerup", endDrag);
    wrap.addEventListener("pointercancel", endDrag);
    wrap.addEventListener("click", (e) => {
      if (dragged) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  }

  window.addEventListener("keydown", (e) => {
    const hero = $("#home");
    if (!hero) return;
    const r = hero.getBoundingClientRect();
    const inView = r.top < window.innerHeight * 0.6 && r.bottom > 0;
    if (!inView || e.target.matches("input, textarea, select")) return;
    if (e.key === "ArrowLeft") setHero(heroIndex - 1);
    if (e.key === "ArrowRight") setHero(heroIndex + 1);
  });

  setHero(0);
  startHeroTimer();
}
/* =========================================================
   BUILD YOUR TABLE
   ========================================================= */
let activeTableCat = (DATA.tableCategories || [])[0] || "To start";

function tableCount() {
  return state.table.reduce((sum, line) => sum + line.qty, 0);
}
function tableTotal() {
  return state.table.reduce((sum, line) => sum + line.qty * line.price, 0);
}

function renderTableTabs() {
  const wrap = $("#tableTabs");
  if (!wrap) return;
  wrap.innerHTML = "";
  (DATA.tableCategories || []).forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tab" + (cat === activeTableCat ? " is-active" : "");
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", String(cat === activeTableCat));
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeTableCat = cat;
      renderTableTabs();
      renderTableList();
    });
    wrap.appendChild(btn);
  });
}

function renderTableList() {
  const wrap = $("#tableList");
  if (!wrap) return;
  const dishes = (DATA.tableDishes || []).filter((d) => d.category === activeTableCat);
  wrap.innerHTML = "";
  dishes.forEach((dish, i) => {
    const inTable = state.table.find((line) => line.id === dish.id);
    const row = document.createElement("article");
    row.className = "dish-row" + (inTable ? " is-added" : "");
    row.style.animationDelay = `${Math.min(i * 35, 210)}ms`;
    row.innerHTML = `
      <img class="dish-row__img" src="${esc(dish.img)}" alt="" loading="lazy" decoding="async" />
      <div class="dish-row__body">
        <div class="dish-row__top"><h4>${esc(dish.name)}</h4><span>${money(dish.price)}</span></div>
        <p>${esc(dish.desc)}</p>
      </div>`;
    const add = document.createElement("button");
    add.type = "button";
    add.className = "dish-row__add";
    add.setAttribute("aria-label", `Add ${dish.name} to your table`);
    add.textContent = "+";
    add.addEventListener("click", () => addTableDish(dish));
    row.appendChild(add);
    wrap.appendChild(row);
  });
}

function addTableDish(dish) {
  if (tableCount() >= 8) {
    toast("Your table is full — eight plates is the sweet spot.");
    return;
  }
  const line = state.table.find((l) => l.id === dish.id);
  if (line) line.qty += 1;
  else state.table.push({ id: dish.id, name: dish.name, price: dish.price, img: dish.img, qty: 1 });
  renderBuilder();
  toast(`${dish.name} added to your table.`);
}

function removeTableDish(id, all) {
  const idx = state.table.findIndex((l) => l.id === id);
  if (idx < 0) return;
  if (all || state.table[idx].qty <= 1) state.table.splice(idx, 1);
  else state.table[idx].qty -= 1;
  renderBuilder();
}

function renderBoard() {
  const board = $("#boardDishes");
  if (!board) return;
  board.innerHTML = "";
  const slots = 8;
  const r = 34;
  const positions = Array.from({ length: slots }, (_, i) => {
    const a = (i / slots) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a) };
  });

  state.table.forEach((line, i) => {
    const plate = document.createElement("button");
    plate.type = "button";
    plate.className = "board__plate";
    plate.style.setProperty("--x", `${positions[i % slots].x}%`);
    plate.style.setProperty("--y", `${positions[i % slots].y}%`);
    plate.title = `Remove one ${line.name}`;
    plate.setAttribute("aria-label", `Remove one ${line.name} from the table`);
    plate.appendChild(makeImg(line.img, line.name));
    if (line.qty > 1) {
      const badge = document.createElement("span");
      badge.textContent = `×${line.qty}`;
      plate.appendChild(badge);
    }
    plate.addEventListener("click", () => removeTableDish(line.id));
    board.appendChild(plate);
  });

  const empty = slots - state.table.length;
  for (let i = 0; i < empty; i++) {
    const pos = positions[(state.table.length + i) % slots];
    const slot = document.createElement("div");
    slot.className = "board__slot";
    slot.style.setProperty("--x", `${pos.x}%`);
    slot.style.setProperty("--y", `${pos.y}%`);
    slot.textContent = "+";
    board.appendChild(slot);
  }
}

function renderTicket() {
  const wrap = $("#ticketLines");
  if (!wrap) return;
  const count = tableCount();
  const total = tableTotal();
  const countEl = $("#ticketCount");
  const totalEl = $("#ticketTotal");
  const cta = $("#orderWithBooking");
  if (countEl) countEl.textContent = `${count} item${count === 1 ? "" : "s"}`;
  if (totalEl) totalEl.textContent = money(total);
  if (cta) cta.disabled = count === 0;

  if (!state.table.length) {
    wrap.innerHTML = '<p class="ticket__empty">Your table is empty.<br /><em>Add a dish to begin.</em></p>';
    return;
  }
  wrap.innerHTML = "";
  state.table.forEach((line) => {
    const row = document.createElement("div");
    row.className = "ticket__line";
    row.innerHTML = `
      <span class="ticket__line-name">${esc(line.name)}</span>
      <span class="ticket__line-qty">×${line.qty}</span>
      <span class="ticket__line-price">${money(line.qty * line.price)}</span>`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "ticket__line-remove";
    remove.textContent = "remove";
    remove.addEventListener("click", () => removeTableDish(line.id, true));
    row.appendChild(remove);
    wrap.appendChild(row);
  });
}

function renderBuilder() {
  renderBoard();
  renderTicket();
  renderTableList();
  updatePreorderUI();
}

function updatePreorderUI() {
  const block = $("#preorder");
  const text = $("#preorderText");
  const pre = $("#ltPre");
  const total = $("#ltTotal");
  if (!block) return;
  if (state.preorderOn && state.table.length) {
    block.hidden = false;
    const label = `${tableCount()} plate${tableCount() === 1 ? "" : "s"} · ${money(tableTotal())}`;
    if (text) text.textContent = label;
    if (pre) pre.textContent = label;
    if (total) total.textContent = money(tableTotal());
  } else {
    block.hidden = true;
    if (pre) pre.textContent = "—";
    if (total) total.textContent = money(0);
  }
}

function initBuilder() {
  renderTableTabs();
  renderBuilder();

  $("#clearTable")?.addEventListener("click", () => {
    if (!state.table.length) return;
    state.table = [];
    state.preorderOn = false;
    renderBuilder();
    toast("Table cleared. Start again whenever you like.");
  });

  $("#orderWithBooking")?.addEventListener("click", () => {
    if (!state.table.length) return;
    state.preorderOn = true;
    updatePreorderUI();
    const book = $("#book");
    if (book) book.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    toast("Pre-order attached. Choose a day and time below.");
  });

  $("#preorderClear")?.addEventListener("click", () => {
    state.preorderOn = false;
    updatePreorderUI();
    toast("Pre-order removed from this booking.");
  });
}
/* =========================================================
   COMBOS, DINING STRIPS, REEL, OFFERS
   ========================================================= */
function initCombos() {
  const wrap = $("#combos");
  if (!wrap) return;
  wrap.innerHTML = "";
  (DATA.combos || []).forEach((combo) => {
    const card = document.createElement("article");
    card.className = "combo";
    card.innerHTML = `
      <div class="combo__media"><img src="${esc(combo.img)}" alt="${esc(combo.alt || combo.name)}" loading="lazy" decoding="async" /></div>
      <div class="combo__body">
        <h3>${esc(combo.name)}</h3>
        <p class="combo__sub">${esc(combo.sub)}</p>
        <div class="combo__meta"><span class="combo__stars">★★★★★</span><span>${esc(combo.rating)} · ${esc(combo.reviews)} reviews</span></div>
        <div class="combo__prices"><strong>${money(combo.price)}</strong><s>${money(combo.oldPrice)}</s><span class="combo__save">SAVE ${money(combo.save)}</span></div>
        <button class="combo__add" type="button">Book this feast</button>
      </div>`;
    $(".combo__add", card).addEventListener("click", () => {
      $("#book")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      toast(`${combo.name} noted — pick a date and we'll hold the table.`);
    });
    wrap.appendChild(card);
  });
}

function initDining() {
  const wrap = $("#strips");
  if (!wrap) return;
  wrap.innerHTML = "";
  (DATA.dining || []).forEach((item, i) => {
    const strip = document.createElement("button");
    strip.type = "button";
    strip.className = "strip";
    strip.setAttribute("aria-label", `${item.name} — dining at Golden Wok`);
    strip.innerHTML = `
      <img src="${esc(item.img)}" alt="${esc(item.alt || item.name)}" loading="lazy" decoding="async" />
      <span class="strip__num">${String(i + 1).padStart(2, "0")}</span>
      <span class="strip__label"><small>${esc(item.alt || "Golden Wok")}</small><strong>${esc(item.name)}</strong></span>`;
    strip.addEventListener("click", () => {
      if (window.innerWidth > 820) return;
      const open = strip.classList.contains("is-open");
      $$(".strip", wrap).forEach((s) => s.classList.remove("is-open"));
      if (!open) strip.classList.add("is-open");
    });
    wrap.appendChild(strip);
  });
}

let reelMetrics = null;
let reelFrame = null;
let reelShown = 0;
const REEL_WORDS = ["Wildly", "Deeply", "Slowly", "Golden"];

function measureReel() {
  const section = $("#cocktails");
  const viewport = $(".reel__viewport");
  const track = $("#reelTrack");
  if (!section || !viewport || !track) return;
  reelMetrics = {
    top: section.offsetTop,
    travel: Math.max(1, section.offsetHeight - window.innerHeight),
    max: Math.max(0, track.scrollWidth - viewport.clientWidth)
  };
}

function updateReel() {
  if (!reelMetrics) measureReel();
  if (!reelMetrics) return;
  const progress = clamp((window.scrollY - reelMetrics.top) / reelMetrics.travel, 0, 1);
  const track = $("#reelTrack");
  const bar = $("#reelBar");
  const count = $("#reelCount");
  const word = $("#typeWord");
  if (track) track.style.transform = `translate3d(${-progress * reelMetrics.max}px, 0, 0)`;
  if (bar) bar.style.transform = `scaleX(${progress})`;
  const total = (DATA.cocktails || []).length;
  const idx = Math.min(total, Math.round(progress * (total - 1)) + 1);
  if (count) count.textContent = `${String(idx).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  if (word) {
    const w = REEL_WORDS[Math.min(REEL_WORDS.length - 1, Math.floor(progress * REEL_WORDS.length))] || REEL_WORDS[0];
    if (w !== word.textContent) word.textContent = w;
  }
  reelShown = idx;
}

function initReel() {
  const track = $("#reelTrack");
  if (!track) return;
  track.innerHTML = "";
  (DATA.cocktails || []).forEach((drink, i) => {
    const card = document.createElement("article");
    card.className = "reel-card";
    card.innerHTML = `
      <img src="${esc(drink.img)}" alt="${esc(drink.alt || drink.name)}" loading="lazy" decoding="async" />
      <div class="reel-card__body">
        <span class="reel-card__num">${String(i + 1).padStart(2, "0")} · Golden Wok bar</span>
        <h3>${esc(drink.name)}</h3>
        <span class="reel-card__notes">${esc(drink.notes)}</span>
        <span class="reel-card__price">${money(drink.price)}</span>
      </div>`;
    track.appendChild(card);
  });

  measureReel();
  updateReel();
  const onScroll = () => {
    if (reelFrame) return;
    reelFrame = requestAnimationFrame(() => {
      updateReel();
      reelFrame = null;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => { measureReel(); updateReel(); });
  window.addEventListener("load", () => { measureReel(); updateReel(); });
  if ("ResizeObserver" in window) new ResizeObserver(() => { measureReel(); updateReel(); }).observe(track);
}

let offerIndex = 0;
let offerTimer = null;
let offerPaused = false;

function showOffer(index) {
  const slides = $$(".offer__slide");
  const dots = $$(".offer__dot");
  if (!slides.length) return;
  offerIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("is-active", i === offerIndex));
  dots.forEach((dot, i) => dot.classList.toggle("is-active", i === offerIndex));
}

function initOffers() {
  const wrap = $("#offerInner");
  const dots = $("#offerDots");
  if (!wrap) return;
  wrap.innerHTML = "";
  (DATA.offers || []).forEach((offer, i) => {
    const slide = document.createElement("article");
    slide.className = "offer__slide" + (i === 0 ? " is-active" : "");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", `${i + 1} of ${DATA.offers.length}`);
    slide.innerHTML = `
      <div class="offer__media">
        <span class="offer__save">${esc(offer.save)}</span>
        <img src="${esc(offer.img)}" alt="${esc(offer.alt || offer.title)}" loading="lazy" decoding="async" />
      </div>
      <div class="offer__body">
        <span class="offer__kicker">${esc(offer.kicker)}</span>
        <h3>${esc(offer.title)}<span>${esc(offer.title2)}</span></h3>
        <p class="offer__script">${esc(offer.script)}</p>
        <p class="offer__note">${esc(offer.note)}</p>
        <div class="offer__actions">
          <button class="btn btn--crimson" type="button" data-offer-cta>${esc(offer.cta)} <span aria-hidden="true">→</span></button>
          <span class="offer__price">${esc(offer.kicker)} · Golden Wok</span>
        </div>
      </div>`;
    $("[data-offer-cta]", slide).addEventListener("click", () => {
      $("#book")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      toast(`${offer.title} ${offer.title2} — choose a date below.`);
    });
    wrap.appendChild(slide);
  });

  if (dots) {
    dots.innerHTML = "";
    (DATA.offers || []).forEach((offer, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "offer__dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", `Show offer ${i + 1}: ${offer.title} ${offer.title2}`);
      dot.addEventListener("click", () => { showOffer(i); restartOfferTimer(); });
      dots.appendChild(dot);
    });
  }

  $("#offerPrev")?.addEventListener("click", () => { showOffer(offerIndex - 1); restartOfferTimer(); });
  $("#offerNext")?.addEventListener("click", () => { showOffer(offerIndex + 1); restartOfferTimer(); });

  const offer = $("#offer");
  offer?.addEventListener("pointerenter", () => { offerPaused = true; });
  offer?.addEventListener("pointerleave", () => { offerPaused = false; });
  offer?.addEventListener("focusin", () => { offerPaused = true; });
  offer?.addEventListener("focusout", () => { offerPaused = false; });

  let startX = null;
  offer?.addEventListener("pointerdown", (e) => { startX = e.clientX; });
  offer?.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const delta = e.clientX - startX;
    startX = null;
    if (Math.abs(delta) < 45) return;
    showOffer(offerIndex + (delta < 0 ? 1 : -1));
    restartOfferTimer();
  });

  restartOfferTimer();
  showOffer(0);
}

function restartOfferTimer() {
  clearInterval(offerTimer);
  if (reducedMotion) return;
  offerTimer = setInterval(() => {
    if (!offerPaused && !document.hidden) showOffer(offerIndex + 1);
  }, 7000);
}
/* =========================================================
   SCROLL-DRIVEN MENU BOOK
   ========================================================= */
let bookIndex = 0;
let bookFrame = null;
let bookMetrics = null;
let bookLastIndex = -1;

function pageFoot(chapter, number) {
  return `<div class="page__foot"><span>Golden Wok · ${esc(chapter.chapter)}</span><span>${String(number).padStart(2, "0")}</span></div>`;
}

function pageLeft(chapter, index) {
  return `
    <div class="page__kicker"><b>${esc(chapter.kicker)}</b><span class="page__cn">${esc(chapter.cn)}</span></div>
    <h3 class="page__title">${esc(chapter.title)}<br />${esc(chapter.title2)}</h3>
    <p class="page__sub">${esc(chapter.subtitle)}</p>
    <div class="page__photo"><img src="${esc(chapter.photo)}" alt="${esc(chapter.title)}" loading="lazy" decoding="async" /></div>
    <p class="page__intro">${esc(chapter.intro || chapter.subtitle)}</p>
    ${pageFoot(chapter, index + 1)}`;
}

function pageRight(chapter, index) {
  if (chapter.cover) {
    const toc = (DATA.menu || []).slice(1).map((c, i) => `
      <div class="page__item">
        <div class="page__item-top"><h4>${esc(c.title)}</h4></div>
        <span class="page__price">${String(i + 2).padStart(2, "0")}</span>
        <p>${esc(c.subtitle)}</p>
      </div>`).join("");
    return `
      <div class="page__kicker"><b>Wok hei · dim sum · cocktails</b><span class="page__cn">菜单</span></div>
      <p class="page__sub">Turn the page for the kitchen list, or use the chapters below.</p>
      <div class="page__list">${toc}</div>
      ${pageFoot(chapter, index + 1)}`;
  }
  const items = (chapter.items || []).map((item) => `
    <div class="page__item">
      <div class="page__item-top">
        <span class="page__veg ${item.veg ? "" : "page__veg--no"}" title="${item.veg ? "Vegetarian" : "Contains meat or seafood"}"></span>
        <h4>${esc(item.name)}</h4>
      </div>
      <span class="page__price">${money(item.price)}</span>
      <p>${esc(item.desc)}</p>
    </div>`).join("");
  return `
    <div class="page__kicker"><b>${esc(chapter.kicker)}</b><span class="page__cn">${esc(chapter.cn)}</span></div>
    <p class="page__sub">${esc(chapter.subtitle)}</p>
    <div class="page__list">${items}</div>
    ${pageFoot(chapter, index + 1)}`;
}

function renderMenuChips() {
  const wrap = $("#menuChips");
  if (!wrap) return;
  wrap.innerHTML = "";
  (DATA.menu || []).forEach((chapter, i) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip" + (i === bookIndex ? " is-active" : "");
    chip.setAttribute("role", "tab");
    chip.setAttribute("aria-selected", String(i === bookIndex));
    chip.textContent = i === 0 ? "Cover" : chapter.title;
    chip.addEventListener("click", () => goToChapter(i));
    wrap.appendChild(chip);
  });
}

function renderMobileBook() {
  const wrap = $("#bookMobile");
  if (!wrap) return;
  const chapter = (DATA.menu || [])[bookIndex];
  if (!chapter) return;
  const items = (chapter.items || []).map((item) => `
    <div class="page__item">
      <div class="page__item-top">
        <span class="page__veg ${item.veg ? "" : "page__veg--no"}"></span>
        <h4>${esc(item.name)}</h4>
      </div>
      <span class="page__price">${money(item.price)}</span>
      <p>${esc(item.desc)}</p>
    </div>`).join("");
  wrap.innerHTML = `
    <article class="book-card">
      <div class="book-card__media"><img src="${esc(chapter.photo)}" alt="${esc(chapter.title)}" loading="lazy" decoding="async" /></div>
      <div class="book-card__body">
        <div class="page__kicker"><b>${esc(chapter.kicker)}</b><span class="page__cn">${esc(chapter.cn)}</span></div>
        <h3>${esc(chapter.title)} ${chapter.cover ? "" : `<span style="font-family:var(--font-script);text-transform:none;color:var(--crimson)">${esc(chapter.title2)}</span>`}</h3>
        <p class="page__sub">${esc(chapter.subtitle)}</p>
        <p class="page__intro">${esc(chapter.intro || chapter.subtitle)}</p>
        <div class="page__list">${items || '<p class="page__intro">Choose a chapter above to open the menu.</p>'}</div>
      </div>
    </article>`;
}

function paintBook(index, frac) {
  const chapters = DATA.menu || [];
  if (!chapters.length) return;
  const idx = clamp(index, 0, chapters.length - 1);
  const nextIdx = (idx + 1) % chapters.length;
  const chapter = chapters[idx];
  const next = chapters[nextIdx];

  if (idx !== bookLastIndex) {
    bookLastIndex = idx;
    bookIndex = idx;
    const left = $("#bookLeft");
    const right = $("#bookRight");
    const front = $("#leafFront");
    const back = $("#leafBack");
    if (left) left.innerHTML = pageLeft(chapter, idx);
    if (right) right.innerHTML = pageRight(chapter, idx);
    if (front) front.innerHTML = pageRight(chapter, idx);
    if (back) back.innerHTML = pageLeft(next, nextIdx);
    const label = $("#bookLabel");
    if (label) label.textContent = idx === 0 ? `Cover · 01 / ${chapters.length}` : `${chapter.kicker} · ${String(idx + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`;
    renderMenuChips();
    if (window.innerWidth <= 900) renderMobileBook();
  }

  const leaf = $("#bookLeaf");
  if (leaf) {
    leaf.style.transition = "none";
    leaf.style.transform = `rotateY(${-180 * frac}deg)`;
  }
}

function measureBook() {
  const section = $("#menu");
  if (!section) return;
  bookMetrics = {
    top: section.offsetTop,
    travel: Math.max(1, section.offsetHeight - window.innerHeight)
  };
}

function updateBook() {
  if (window.innerWidth <= 900) return;
  if (!bookMetrics) measureBook();
  if (!bookMetrics) return;
  const n = (DATA.menu || []).length;
  if (!n) return;
  const progress = clamp((window.scrollY - bookMetrics.top) / bookMetrics.travel, 0, 1);
  const raw = progress * (n - 1);
  const idx = Math.min(n - 1, Math.floor(raw));
  const local = idx >= n - 1 ? 0 : clamp(raw - idx, 0, 1);
  const flip = local < 0.72 ? 0 : clamp((local - 0.72) / 0.28, 0, 1);
  paintBook(idx, flip);
}

function goToChapter(index) {
  const n = (DATA.menu || []).length;
  if (!n) return;
  const target = clamp(index, 0, n - 1);
  if (window.innerWidth <= 900) {
    bookIndex = target;
    paintBook(target, 0);
    renderMenuChips();
    renderMobileBook();
    $("#menu")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    return;
  }
  measureBook();
  if (!bookMetrics) return;
  const progress = target / Math.max(1, n - 1);
  const y = bookMetrics.top + progress * bookMetrics.travel;
  window.scrollTo({ top: y + 1, behavior: reducedMotion ? "auto" : "smooth" });
}

function initMenuBook() {
  if (!$("#book")) return;
  paintBook(0, 0);
  renderMenuChips();
  renderMobileBook();
  measureBook();
  updateBook();

  $("#bookPrev")?.addEventListener("click", () => goToChapter(bookIndex - 1));
  $("#bookNext")?.addEventListener("click", () => goToChapter(bookIndex + 1));

  let frame = null;
  window.addEventListener("scroll", () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      updateBook();
      frame = null;
    });
  }, { passive: true });
  window.addEventListener("resize", () => {
    measureBook();
    updateBook();
    renderMobileBook();
  });
  window.addEventListener("load", () => { measureBook(); updateBook(); });

  window.addEventListener("keydown", (e) => {
    const section = $("#menu");
    if (!section) return;
    const r = section.getBoundingClientRect();
    if (r.top > window.innerHeight * 0.5 || r.bottom < window.innerHeight * 0.5) return;
    if (e.target.matches("input, textarea, select")) return;
    if (e.key === "ArrowLeft") goToChapter(bookIndex - 1);
    if (e.key === "ArrowRight") goToChapter(bookIndex + 1);
  });
}
/* =========================================================
   FIRE & STEAM WIPE
   ========================================================= */
function initWipe() {
  const wipe = $("#wipe");
  const handle = $("#wipeHandle");
  if (!wipe || !handle) return;
  let pos = 50;
  let dragging = false;
  let auto = !reducedMotion;
  let dir = 1;

  const setPos = (value) => {
    pos = clamp(value, 0, 100);
    wipe.style.setProperty("--pos", `${pos}%`);
    handle.setAttribute("aria-valuenow", String(Math.round(pos)));
  };
  const fromEvent = (e) => {
    const r = wipe.getBoundingClientRect();
    return ((e.clientX - r.left) / r.width) * 100;
  };

  setPos(50);

  wipe.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button") && !e.target.closest("#wipeHandle")) return;
    dragging = true;
    auto = false;
    setPos(fromEvent(e));
    wipe.setPointerCapture?.(e.pointerId);
    e.preventDefault();
  });
  wipe.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    setPos(fromEvent(e));
  });
  const stop = () => { dragging = false; };
  wipe.addEventListener("pointerup", stop);
  wipe.addEventListener("pointercancel", stop);
  wipe.addEventListener("pointerleave", (e) => { if (dragging && e.buttons === 0) dragging = false; });

  handle.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    auto = false;
    setPos(pos + (e.key === "ArrowRight" ? 6 : -6));
  });

  if (reducedMotion) return;
  setInterval(() => {
    if (!auto) return;
    pos += dir * 0.22;
    if (pos > 72) dir = -1;
    if (pos < 28) dir = 1;
    setPos(pos);
  }, 60);
}

/* =========================================================
   BAR NIGHTS
   ========================================================= */
function initNights() {
  const track = $("#nightsTrack");
  if (!track) return;
  const cards = (DATA.nights || []).map((night) => `
    <button class="night" type="button" data-day="${esc(night.day)}" data-name="${esc(night.name)}" aria-label="${esc(night.name)}, ${esc(night.when)}. Book this night.">
      <img src="${esc(night.img)}" alt="${esc(night.alt || night.name)}" loading="lazy" decoding="async" />
      <span class="night__cat">${esc(night.category)}</span>
      <span class="night__body">
        <span class="night__day">${esc(night.day)}</span>
        <h3>${esc(night.name)}</h3>
        <span class="night__when">${esc(night.when)}</span>
        <span class="night__desc">${esc(night.desc)}</span>
      </span>
    </button>`).join("");
  track.innerHTML = cards + cards;

  track.addEventListener("click", (e) => {
    const card = e.target.closest(".night");
    if (!card) return;
    bookNight(card.dataset.day, card.dataset.name);
  });
  track.addEventListener("focusin", () => track.classList.add("is-paused"));
  track.addEventListener("focusout", () => track.classList.remove("is-paused"));

  if (reducedMotion) track.classList.add("is-paused");
}

/* =========================================================
   BOOKING
   ========================================================= */
const BOOK_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const BOOK_TIMES = ["12:30", "13:30", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30"];
const bookingDates = [];
let selectedDateIdx = 0;
let submitted = false;

function buildDates() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const hours = DATA.hours?.[date.getDay()];
    bookingDates.push({ date, closed: !hours || !!hours.closed });
  }
}

function dateLabel(date) {
  return `${DAYS_SHORT[date.getDay()]} ${date.getDate()} ${BOOK_MONTHS[date.getMonth()]}`;
}

function renderDateChips() {
  const wrap = $("#dateChips");
  if (!wrap) return;
  wrap.innerHTML = "";
  const today = new Date();
  bookingDates.forEach((entry, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip chip--date" + (i === selectedDateIdx ? " is-active" : "");
    btn.disabled = entry.closed;
    btn.setAttribute("aria-pressed", String(i === selectedDateIdx));
    const isToday = entry.date.toDateString() === today.toDateString();
    btn.innerHTML = `
      <small>${isToday ? "Today" : DAYS_SHORT[entry.date.getDay()]}</small>
      <strong>${entry.date.getDate()}</strong>
      <em>${entry.closed ? "Closed" : BOOK_MONTHS[entry.date.getMonth()]}</em>`;
    btn.addEventListener("click", () => selectDate(i));
    wrap.appendChild(btn);
  });
}

function renderTimeChips() {
  const wrap = $("#timeChips");
  const note = $("#timeNote");
  if (!wrap) return;
  wrap.innerHTML = "";
  const entry = bookingDates[selectedDateIdx];
  if (!entry || entry.closed) {
    state.booking.time = null;
    if (note) {
      note.textContent = "We're closed on Mondays. Pick another day to see times.";
      note.classList.add("is-warn");
    }
    updateTicket();
    return;
  }
  const day = entry.date.getDay();
  const hours = DATA.hours[day];
  const open = parseMinutes(hours.open);
  let close = parseMinutes(hours.close);
  if (close <= open) close += 1440;
  const now = new Date();
  const isToday = entry.date.toDateString() === now.toDateString();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const slots = BOOK_TIMES.filter((t) => {
    const m = parseMinutes(t);
    if (m < open || m > close - 45) return false;
    if (isToday && m < nowMins + 60) return false;
    return true;
  });

  if (!slots.length) {
    state.booking.time = null;
    if (note) {
      note.textContent = isToday ? "No tables left tonight — try tomorrow." : "No times available on this day.";
      note.classList.add("is-warn");
    }
    updateTicket();
    return;
  }
  if (!state.booking.time || !slots.includes(state.booking.time)) state.booking.time = slots[0];
  if (note) {
    note.textContent = `${day === 5 || day === 6 ? "Kitchen open late · last seating 22:30" : "Last seating 30 minutes before close"}`;
    note.classList.remove("is-warn");
  }
  slots.forEach((time) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (time === state.booking.time ? " is-active" : "");
    btn.textContent = time;
    btn.setAttribute("aria-pressed", String(time === state.booking.time));
    btn.addEventListener("click", () => {
      state.booking.time = time;
      submitted = false;
      renderTimeChips();
      updateTicket();
    });
    wrap.appendChild(btn);
  });
  updateTicket();
}

function selectDate(index) {
  if (!bookingDates[index]) return;
  selectedDateIdx = index;
  state.booking.date = bookingDates[index].date;
  state.booking.time = null;
  submitted = false;
  renderDateChips();
  renderTimeChips();
  updateTicket();
}

function renderZones() {
  const wrap = $("#zoneChips");
  if (!wrap) return;
  wrap.innerHTML = "";
  (DATA.zones || []).forEach((zone, i) => {
    const label = document.createElement("label");
    label.className = "zone" + (i === 0 ? " is-checked" : "");
    label.innerHTML = `
      <input type="radio" name="seat" value="${esc(zone.id)}" ${i === 0 ? "checked" : ""} />
      <img src="${esc(zone.img)}" alt="" loading="lazy" decoding="async" />
      <span class="zone__text"><strong>${esc(zone.name)}</strong><span>${esc(zone.note)}</span></span>`;
    const input = $("input", label);
    input.addEventListener("change", () => {
      state.booking.zone = zone.id;
      submitted = false;
      $$(".zone", wrap).forEach((z) => z.classList.remove("is-checked"));
      label.classList.add("is-checked");
      updateTicket();
    });
    wrap.appendChild(label);
  });
  if (DATA.zones?.length) state.booking.zone = DATA.zones[0].id;
}

function updateTicket() {
  const date = bookingDates[selectedDateIdx]?.date;
  const zone = (DATA.zones || []).find((z) => z.id === state.booking.zone);
  const dayEl = $("#ltDay");
  const timeEl = $("#ltTime");
  const guestsEl = $("#ltGuests");
  const zoneEl = $("#ltZone");
  const preEl = $("#ltPre");
  const totalEl = $("#ltTotal");
  const statusEl = $("#ticketStatus");
  if (dayEl) dayEl.textContent = date ? dateLabel(date) : "—";
  if (timeEl) timeEl.textContent = state.booking.time || (bookingDates[selectedDateIdx]?.closed ? "Closed" : "—");
  if (guestsEl) guestsEl.textContent = String(state.booking.guests);
  if (zoneEl) zoneEl.textContent = zone ? zone.name : "—";
  if (preEl) preEl.textContent = state.preorderOn && state.table.length ? `${tableCount()} plates · ${money(tableTotal())}` : "—";
  if (totalEl) totalEl.textContent = money(state.preorderOn ? tableTotal() : 0);
  if (statusEl) {
    statusEl.textContent = submitted ? "Requested" : "Live ticket";
    statusEl.classList.toggle("is-done", submitted);
  }
}

function resetSubmitState() {
  if (!submitted) return;
  submitted = false;
  const note = $("#bookingNote");
  if (note) { note.textContent = ""; note.classList.remove("is-error"); }
  updateTicket();
}

function initBooking() {
  buildDates();
  const firstOpen = bookingDates.findIndex((entry) => !entry.closed);
  selectedDateIdx = firstOpen >= 0 ? firstOpen : 0;
  state.booking.date = bookingDates[selectedDateIdx]?.date;
  renderDateChips();
  renderZones();
  renderTimeChips();

  const photos = $("#bookingPhotos");
  if (photos) {
    const pick = (DATA.zones || [])[3] || (DATA.zones || [])[0];
    if (pick) photos.innerHTML = `<img src="${esc(pick.img)}" alt="" loading="lazy" decoding="async" />`;
  }

  const down = $("#guestsDown");
  const up = $("#guestsUp");
  const syncGuests = () => {
    const value = $("#guestsValue");
    if (value) value.textContent = String(state.booking.guests);
    if (down) down.disabled = state.booking.guests <= 1;
    if (up) up.disabled = state.booking.guests >= 12;
    updateTicket();
  };
  down?.addEventListener("click", () => {
    state.booking.guests = clamp(state.booking.guests - 1, 1, 12);
    submitted = false;
    syncGuests();
  });
  up?.addEventListener("click", () => {
    state.booking.guests = clamp(state.booking.guests + 1, 1, 12);
    submitted = false;
    syncGuests();
  });
  syncGuests();

  $("#guestName")?.addEventListener("input", (e) => {
    state.booking.name = e.target.value;
    e.target.classList.remove("is-error");
    resetSubmitState();
  });
  $("#guestPhone")?.addEventListener("input", (e) => {
    state.booking.phone = e.target.value;
    e.target.classList.remove("is-error");
    resetSubmitState();
  });

  $("#bookingForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = $("#guestName");
    const phoneInput = $("#guestPhone");
    const note = $("#bookingNote");
    const name = (nameInput?.value || "").trim();
    const phone = (phoneInput?.value || "").trim();
    const errors = [];
    if (name.length < 2) { errors.push("your name"); nameInput?.classList.add("is-error"); }
    if (phone.replace(/\D/g, "").length < 7) { errors.push("a phone number"); phoneInput?.classList.add("is-error"); }
    if (!state.booking.time) errors.push("a time");
    if (!state.booking.zone) errors.push("a seat");

    if (errors.length) {
      if (note) {
        note.textContent = `Please add ${errors.join(", ")} to request the table.`;
        note.classList.add("is-error");
      }
      toast("A couple of details are missing.");
      return;
    }
    state.booking.name = name;
    state.booking.phone = phone;
    submitted = true;
    if (note) {
      note.textContent = `Thank you, ${name.split(" ")[0]}. We'll text ${phone} within 30 minutes to confirm.`;
      note.classList.remove("is-error");
    }
    updateTicket();
    toast("Table requested — keep an eye on your phone.");
  });

  const resetAll = () => { if (submitted) resetSubmitState(); };
  $("#dateChips")?.addEventListener("click", resetAll);
  $("#timeChips")?.addEventListener("click", resetAll);
}

function bookNight(dayName, nightName) {
  if (!bookingDates.length) return;
  const dayIdx = DAYS.indexOf(dayName);
  let found = -1;
  for (let i = 0; i < bookingDates.length; i++) {
    if (bookingDates[i].date.getDay() === dayIdx && !bookingDates[i].closed) { found = i; break; }
  }
  if (found >= 0) selectDate(found);
  $("#book")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  toast(`${nightName} — ${found >= 0 ? dateLabel(bookingDates[found].date) : "pick a date"} at Golden Wok.`);
}
/* =========================================================
   BOOT
   ========================================================= */
function bootGoldenWok() {
  initChrome();
  initOpenPill();
  initFooterHours();
  initTicker();
  initHero();
  initBuilder();
  initCombos();
  initDining();
  initReel();
  initOffers();
  initMenuBook();
  initWipe();
  initNights();
  initBooking();
  initLazy();

  const refresh = () => {
    measureReel();
    updateReel();
    measureBook();
    updateBook();
  };
  window.addEventListener("load", refresh);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh).catch(() => {});
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootGoldenWok, { once: true });
} else {
  bootGoldenWok();
}
