// localStorage
function getWatchlist() {
  return JSON.parse(localStorage.getItem('watchlist')) || [];
}

function saveWatchlist(list) {
  localStorage.setItem('watchlist', JSON.stringify(list));
}

const cards = document.querySelectorAll('.movie-card');

cards.forEach((card) => {
  const btn = card.querySelector('.addbtn');
  const toast = card.querySelector('.toast');

  btn.addEventListener('click', () => {
    //get data when click the button
    const movie = {
      title: card.querySelector('.movie-title').textContent.trim(),
      year: card.querySelector('.movie-year').textContent.trim(),
      poster: card.querySelector('.movie-poster').src,
      info: card.querySelector('.info').textContent.trim(),
    };

    const watchlist = getWatchlist();

    //can't add the same movie
    const exists = watchlist.some((item) => item.title === movie.title);
    if (!exists) {
      watchlist.push(movie);
      saveWatchlist(watchlist);
    }

    //Toast
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2000);
  });
});

// watchlistContainer
const watchlistContainer = document.querySelector('.watchlist-container');

function renderWatchlist() {
  if (!watchlistContainer) return;

  const watchlist = getWatchlist();
  watchlistContainer.innerHTML = '';

  // if not have any movie yet
  if (watchlist.length === 0) {
    watchlistContainer.innerHTML = `<p class="empty-msg">Empty right now</p>`;
    return;
  }

  watchlist.forEach((movie, index) => {
    const row = document.createElement('div');
    row.className = 'watchlist-item';

    row.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title}" class="watchlist-poster" />
      <div class="watchlist-detail">
        <h3>${movie.title} <span>(${movie.year})</span></h3>
        <p>${movie.info}</p>
      </div>
      <button class="removebtn">Remove</button>
    `;

    // remove the movie and refresh the page
    row.querySelector('.removebtn').addEventListener('click', () => {
      watchlist.splice(index, 1);
      saveWatchlist(watchlist);
      renderWatchlist();
    });

    watchlistContainer.appendChild(row);
  });
}

const searchInput = document.querySelector('.search-bar');

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const keyword = searchInput.value.trim().toLowerCase();

    cards.forEach((card) => {
      const title = card
        .querySelector('.movie-title')
        .textContent.toLowerCase();
      const year = card.querySelector('.movie-year').textContent.toLowerCase();
      const info = card.querySelector('.info').textContent.toLowerCase();

      const isMatch =
        title.includes(keyword) ||
        year.includes(keyword) ||
        info.includes(keyword);

      card.classList.toggle('hide', !isMatch);
    });
  });
}

renderWatchlist();
