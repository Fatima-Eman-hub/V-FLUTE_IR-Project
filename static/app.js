const form = document.getElementById('search-form');
const queryInput = document.getElementById('query');
const resultsContainer = document.getElementById('results');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const query = queryInput.value.trim();
  if (!query) {
    resultsContainer.innerHTML = '<div class="empty-state">Please enter a claim or phrase to search.</div>';
    return;
  }

  resultsContainer.innerHTML = '<div class="empty-state">Searching the V-FLUTE corpus...</div>';

  try {
    const response = await fetch('/api/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query })
    });

    const data = await response.json();
    if (!data.results || data.results.length === 0) {
      resultsContainer.innerHTML = '<div class="empty-state">No closely matching examples were found. Try a different claim.</div>';
      return;
    }

    resultsContainer.innerHTML = data.results
      .map(
        (item) => `
          <article class="result-card">
            <h4>${item.claim}</h4>
            <p><strong>Label:</strong> ${item.label}</p>
            <p><strong>Phenomenon:</strong> ${item.phenomenon}</p>
            <p>${item.explanation}</p>
            <div class="result-meta">
              <span>Similarity: ${item.score}</span>
              <span>Source: ${item.source_dataset}</span>
            </div>
          </article>
        `
      )
      .join('');
  } catch (error) {
    resultsContainer.innerHTML = '<div class="empty-state">The search request failed. Please try again.</div>';
  }
});
