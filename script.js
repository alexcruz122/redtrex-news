const container = document.getElementById('newsContainer');
const searchInput = document.getElementById('searchInput');

let newsData = [];

async function loadNews() {
  const response = await fetch('news.json');
  newsData = await response.json();
  displayNews(newsData);
}

function displayNews(news) {
  container.innerHTML = '';

  news.forEach(article => {

    const card = document.createElement('div');
    card.classList.add('news-card');

    card.innerHTML = `
      <img src="${article.image}" alt="${article.title}">

      <div class="news-content">
        <span class="news-category">${article.category}</span>

        <h3>${article.title}</h3>

        <p>${article.description}</p>

        <div class="news-meta">
          <span>${article.date}</span>

          <button class="read-more" onclick="window.open('${article.link}', '_blank')">
            Read More
          </button>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

searchInput.addEventListener('input', () => {

  const value = searchInput.value.toLowerCase();

  const filtered = newsData.filter(article =>
    article.title.toLowerCase().includes(value) ||
    article.category.toLowerCase().includes(value) ||
    article.description.toLowerCase().includes(value)
  );

  displayNews(filtered);
});

loadNews();