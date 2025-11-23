function showSection(id) {
  document.querySelectorAll("section").forEach((sec) => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

async function loadStats() {
  const statsDiv = document.getElementById("stats");
  statsDiv.innerHTML = "<p>Loading market data...</p>";

  try {
    const resp = await fetch("http://localhost:8080/api/markets");
    const data = await resp.json();

    statsDiv.innerHTML = data.map(c => `
      <div class="card">
        <h3>${c.name}</h3>
        <p>${c.price}</p>
        <small style="color:${c.change>=0 ? 'green':'red'}">${c.change}%</small>
      </div>
    `).join('');
  } catch (err) {
    statsDiv.innerHTML = "<p>Failed to load data. Is the backend running?</p>";
    console.error(err);
  }
}

async function loadNews() {
  const container = document.getElementById("news-container");
  container.innerHTML = "<p>Loading news...</p>";
  try {
    const resp = await fetch("http://localhost:8080/api/news");
    const data = await resp.json();
    container.innerHTML = "";

    if (!data.articles || data.articles.length === 0) {
      container.innerHTML = "<p>No news available.</p>";
      return;
    }

    data.articles.forEach(article => {
      const item = document.createElement("div");
      item.className = "news-item";
      item.innerHTML = `
        <img src="${article.image || 'https://via.placeholder.com/300x160'}" alt="News Image">
        <div>
          <h4>${article.title}</h4>
          <p>${article.description || ''}</p>
          <a href="${article.url}" target="_blank">Read more</a>
        </div>
      `;
      container.appendChild(item);
    });
  } catch (error) {
    container.innerHTML = "<p>Failed to load news. Is the backend running?</p>";
    console.error(error);
  }
}

// run on load
loadStats();
loadNews();
