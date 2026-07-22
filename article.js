// Reads ?id=... from the URL, looks it up in ARTICLES (from articles.js),
// and renders it. Also shows a few related articles at the bottom.

const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const article = getArticle(id);

const contentEl = document.getElementById("articleContent");

if (!article) {
  document.getElementById("pageTitle").textContent = "Article not found — Mishter Gaming";
  contentEl.innerHTML = `
    <span class="kicker">Not found</span>
    <h1 class="article__title">This article doesn't exist (yet).</h1>
    <p class="article__dek">Double check the link, or head back to the homepage to browse everything we've published.</p>
  `;
} else {
  document.getElementById("pageTitle").textContent = `${article.title} — Mishter Gaming`;

  const kickerText = article.type === "review"
    ? `Review · ${article.genreLabel}`
    : article.type === "news"
      ? article.tag
      : "Opinion";

  const scoreHtml = article.type === "review" ? `
    <div class="article__score">
      <div class="score-stamp score-stamp--lg">
        <span class="score-stamp__num">${article.score}</span>
      </div>
    </div>` : "";

  const bylineHtml = article.byline ? `
    <p class="byline">
      <span class="byline__name">Written by ${article.byline}</span>
      <span class="byline__dot">·</span>
      <span class="byline__date">${article.readTime || ""}</span>
    </p>` : `<p class="byline"><span class="byline__date">${article.date || ""}</span></p>`;

  const bodyParagraphs = article.body
    .trim()
    .split("\n\n")
    .map(p => `<p>${p.trim()}</p>`)
    .join("");

  contentEl.innerHTML = `
    <span class="kicker ${article.type === 'review' ? 'kicker--orange' : ''}">${kickerText}</span>
    <h1 class="article__title">${article.title}</h1>
    ${article.dek ? `<p class="article__dek">${article.dek}</p>` : ""}
    ${bylineHtml}
    ${scoreHtml}
    <div class="article__body">${bodyParagraphs}</div>
  `;

  // related: same type, excluding this one, up to 3
  const related = getByType(article.type).filter(a => a.id !== article.id).slice(0, 3);
  if (related.length) {
    const relatedSection = document.getElementById("relatedSection");
    const relatedGrid = document.getElementById("relatedGrid");
    relatedGrid.innerHTML = related.map(r => `
      <a class="related__card" href="article.html?id=${r.id}">
        <span class="related__kicker">${r.type === "review" ? r.genreLabel : (r.tag || "Opinion")}</span>
        <h4>${r.title}</h4>
      </a>
    `).join("");
    relatedSection.hidden = false;
  }
}
