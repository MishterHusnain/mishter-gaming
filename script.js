// All games, studios, and articles below are invented placeholder content
// for layout/demo purposes — swap in your real coverage whenever you're ready.

const REVIEWS = [
  {
    genre: "rpg", genreLabel: "FANTASY RPG", score: "9.2",
    title: "Ashfall Kingdoms",
    dek: "A map you can hold in your head, and forty hours that never once feel padded.",
    body: "Ashfall Kingdoms trades open-world bloat for careful, hand-placed density. Every ruin hides something worth finding, and the choice-driven main quest resists the urge to sand off its own consequences. It's the rare RPG that gets shorter, not longer, the more you think about what to cut.",
  },
  {
    genre: "shooter", genreLabel: "SHOOTER", score: "8.4",
    title: "Chrome Vipers",
    dek: "Weapon-swapping this fast shouldn't feel this readable. Somehow it does.",
    body: "Chrome Vipers' whole identity rests on a swap-cancel mechanic that, on paper, sounds like it should be unreadable chaos. In practice the sound design and hit-stop timing make every cancel legible even in an 8-player scrum. The campaign is forgettable; the multiplayer is not.",
  },
  {
    genre: "indie", genreLabel: "INDIE PLATFORMER", score: "8.9",
    title: "Pixel Brigade",
    dek: "A love letter to run-and-gun classics that never leans on nostalgia alone.",
    body: "Pixel Brigade knows exactly which decade it's borrowing from, and then refuses to stop there — the squad-swap mechanic in the back half of the game is a genuinely new idea bolted cleanly onto an old frame. Six hours, not a wasted one.",
  },
  {
    genre: "sim", genreLabel: "COZY SIM", score: "7.8",
    title: "Meadowlight",
    dek: "The most relaxing game about debt management you'll play this year.",
    body: "Meadowlight undersells itself as a cozy farming sim when it's really a spreadsheet with a soul. The pacing sags around hour twenty once every system has been unlocked, but the first fifteen hours are as good as anything in the genre.",
  },
  {
    genre: "shooter", genreLabel: "STEALTH", score: "8.1",
    title: "Wraith Protocol",
    dek: "Every alarm you trigger becomes a puzzle instead of a failure state.",
    body: "Where most stealth games punish a blown cover with a reload, Wraith Protocol lets the chaos become its own kind of solvable problem. It's a smart twist that makes the genre's tensest moment feel like an opportunity instead of a mistake.",
  },
  {
    genre: "rpg", genreLabel: "MECHA ACTION", score: "8.6",
    title: "Iron Choir",
    dek: "The mech customization is deep enough to hide a second game inside it.",
    body: "Iron Choir's story is functional at best, but the frame-building system alone justifies the price. Swapping a single actuator can change your entire playstyle mid-run, and the game trusts you to figure out why.",
  },
];

const NEWS = [
  { date: "JUL 18", tag: "Studio News", title: "Halcyon Forge teases sequel to Ashfall Kingdoms with a single cryptic frame", body: "No release window, no title card — just eleven seconds of concept art posted to the studio's usually-dormant social account. Fans have already started cataloguing every visible detail." },
  { date: "JUL 15", tag: "Delay", title: "Chrome Vipers publisher pushes next season to spring, cites 'polish over pace'", body: "The delay comes after a rocky launch season plagued by matchmaking issues. The publisher says the extra months will go toward server infrastructure rather than new content." },
  { date: "JUL 12", tag: "Industry", title: "Three mid-size studios announce a shared engine initiative", body: "Pooling engine development costs across studios that would otherwise be competitors is an unusual move — but not an unprecedented one, as smaller teams look for ways to compete with AAA production budgets." },
  { date: "JUL 09", tag: "Hardware", title: "Handheld sales climb for the third straight quarter", body: "Portable-first releases are becoming a real design consideration rather than an afterthought, according to the latest quarterly hardware breakdown." },
  { date: "JUL 05", tag: "Community", title: "Meadowlight's modding scene hits 10,000 uploads in under a year", body: "What started as texture swaps has turned into entirely new seasonal event chains, built and maintained entirely by the community." },
];

const OPINIONS = [
  { title: "Difficulty sliders aren't the compromise we keep pretending they are", dek: "The industry still talks about accessible difficulty like it's a concession. It's a design tool, and the games treating it that way are better for it.", body: "There's a persistent idea that adjustable difficulty somehow dilutes a designer's intent. But the best implementations — sliders for individual mechanics rather than one blunt setting — actually let more of the intended experience through, not less. It's time we stopped treating 'easy mode' as an apology." },
  { title: "The 40-hour RPG is a budget decision, not a design one", dek: "Most open-world bloat isn't a creative choice. It's a marketing line on a box.", body: "Playtime-as-value-proposition has quietly become the default pitch for big-budget RPGs, and it shows in the pacing. The games willing to end at twenty hours are, disproportionately, the ones people actually remember a year later." },
  { title: "Review scores are a blunt instrument, and we should say so more often", dek: "A number next to a review flattens a hundred small judgment calls into one digit. That's fine, as long as everyone remembers it's a summary, not a verdict.", body: "We keep the score system on this site because readers ask for it, not because it captures nuance well. Read the review. The number is a bookmark, not the argument." },
];

// ---- render content -------------------------------------------------------
const reviewGrid = document.getElementById("reviewGrid");
function renderReviews(filter = "all") {
  reviewGrid.innerHTML = "";
  REVIEWS.filter(r => filter === "all" || r.genre === filter).forEach(r => {
    const card = document.createElement("div");
    card.className = "review-card";
    card.innerHTML = `
      <div class="review-card__cover" data-genre="${r.genre}">
        <span class="review-card__genre">${r.genreLabel}</span>
        <div class="score-stamp"><span class="score-stamp__num">${r.score}</span></div>
      </div>
      <h3 class="review-card__title">${r.title}</h3>
      <p class="review-card__dek">${r.dek}</p>
    `;
    card.addEventListener("click", () => openArticle(`Review · ${r.genreLabel}`, r.title, r.body));
    reviewGrid.appendChild(card);
    revealObserver.observe(card);
  });
}
renderReviews();

document.getElementById("reviewFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-tab");
  if (!btn) return;
  document.querySelectorAll(".filter-tab").forEach(f => f.classList.remove("is-active"));
  btn.classList.add("is-active");
  renderReviews(btn.dataset.genre);
});

const newsList = document.getElementById("newsList");
NEWS.forEach(n => {
  const item = document.createElement("div");
  item.className = "news-item";
  item.innerHTML = `
    <span class="news-item__date">${n.date}</span>
    <h4 class="news-item__title">${n.title}</h4>
    <span class="news-item__tag">${n.tag}</span>
  `;
  item.addEventListener("click", () => openArticle(n.tag, n.title, n.body));
  newsList.appendChild(item);
});

const opinionGrid = document.getElementById("opinionGrid");
OPINIONS.forEach(o => {
  const card = document.createElement("div");
  card.className = "opinion-card";
  card.innerHTML = `
    <span class="kicker">Opinion</span>
    <h4>${o.title}</h4>
    <p>${o.dek}</p>
  `;
  card.addEventListener("click", () => openArticle("Opinion", o.title, o.body));
  opinionGrid.appendChild(card);
});

// ---- scroll reveal ---------------------------------------------------------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".news-item, .opinion-card").forEach(el => revealObserver.observe(el));

setTimeout(() => {
  document.querySelectorAll(".review-card, .news-item, .opinion-card").forEach(el => el.classList.add("is-visible"));
}, 2500);

// ---- article modal ---------------------------------------------------------
const modal = document.getElementById("articleModal");
const modalKicker = document.getElementById("modalKicker");
const modalTitle = document.getElementById("modalTitle");
const modalByline = document.getElementById("modalByline");
const modalBody = document.getElementById("modalBody");

function openArticle(kicker, title, body) {
  modalKicker.textContent = kicker;
  modalTitle.textContent = title;
  modalByline.textContent = "";
  modalBody.textContent = body;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}
function closeArticle() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}
modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeArticle));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeArticle(); });

// ---- newsletter form (no backend — just a friendly confirmation) ----------
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = e.target.querySelector("button");
  const original = btn.textContent;
  btn.textContent = "Subscribed ✓";
  btn.disabled = true;
  setTimeout(() => { btn.textContent = original; btn.disabled = false; e.target.reset(); }, 2500);
});
