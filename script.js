// Homepage rendering. All content comes from articles.js (ARTICLES array)
// so there's exactly one place to add new content — see articles.js.

const reviewGrid = document.getElementById("reviewGrid");
function renderReviews(filter = "all") {
  reviewGrid.innerHTML = "";
  getByType("review")
    .filter(r => filter === "all" || r.genre === filter)
    .forEach(r => {
      const card = document.createElement("a");
      card.className = "review-card";
      card.href = `article.html?id=${r.id}`;
      card.innerHTML = `
        <div class="review-card__cover" data-genre="${r.genre}">
          <span class="review-card__genre">${r.genreLabel}</span>
          <div class="score-stamp"><span class="score-stamp__num">${r.score}</span></div>
        </div>
        <h3 class="review-card__title">${r.title}</h3>
        <p class="review-card__dek">${r.dek}</p>
      `;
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
getByType("news").forEach(n => {
  const item = document.createElement("a");
  item.className = "news-item";
  item.href = `article.html?id=${n.id}`;
  item.innerHTML = `
    <span class="news-item__date">${n.date}</span>
    <h4 class="news-item__title">${n.title}</h4>
    <span class="news-item__tag">${n.tag}</span>
  `;
  newsList.appendChild(item);
  revealObserver.observe(item);
});

const opinionGrid = document.getElementById("opinionGrid");
getByType("opinion").forEach(o => {
  const card = document.createElement("a");
  card.className = "opinion-card";
  card.href = `article.html?id=${o.id}`;
  card.innerHTML = `
    <span class="kicker">Opinion</span>
    <h4>${o.title}</h4>
    <p>${o.dek}</p>
  `;
  opinionGrid.appendChild(card);
  revealObserver.observe(card);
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

setTimeout(() => {
  document.querySelectorAll(".review-card, .news-item, .opinion-card").forEach(el => el.classList.add("is-visible"));
}, 2500);

// ---- newsletter form (no backend — just a friendly confirmation) ----------
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = e.target.querySelector("button");
  const original = btn.textContent;
  btn.textContent = "Subscribed ✓";
  btn.disabled = true;
  setTimeout(() => { btn.textContent = original; btn.disabled = false; e.target.reset(); }, 2500);
});
