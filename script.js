const jokeText = document.getElementById('joke-text');
const jokeBtn = document.getElementById('joke-btn');
const copyBtn = document.getElementById('copy-btn');
const favBtn = document.getElementById('fav-btn');
const autoBtn = document.getElementById('auto-btn');
const toast = document.getElementById('toast');
const jokeCountEl = document.getElementById('joke-count');
const progressTrack = document.getElementById('progress-track');
const progressBar = document.getElementById('progress-bar');

const toggleFavsBtn = document.getElementById('toggle-favs');
const drawerArrow = document.getElementById('drawer-arrow');
const favDrawer = document.getElementById('fav-drawer');
const favList = document.getElementById('fav-list');
const favCount = document.getElementById('fav-count');
const clearFavsBtn = document.getElementById('clear-favs');
const emptyFavsMsg = document.getElementById('empty-favs');

const STORAGE_KEY = 'minimalist_joke_favorites_v3';
const AUTO_INTERVAL_MS = 10000;

let currentJoke = '';
let sessionCount = 0;
let favorites = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let toastTimer;
let autoTimer = null;
let progressTimer = null;
let progressStart = 0;

function showToast(msg) {
    toast.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast.textContent = ''), 2000);
}

function saveFavorites() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    renderFavorites();
}

function renderFavorites() {
    favCount.textContent = favorites.length;
    const isEmpty = favorites.length === 0;
    emptyFavsMsg.hidden = !isEmpty;
    clearFavsBtn.hidden = isEmpty || favDrawer.hidden;

    favList.innerHTML = '';
    favorites.forEach((joke, index) => {
        const li = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = joke;

        const delBtn = document.createElement('button');
        delBtn.className = 'remove-btn';
        delBtn.textContent = '×';
        delBtn.title = 'Remove';
        delBtn.addEventListener('click', () => {
            favorites.splice(index, 1);
            saveFavorites();
        });

        li.append(span, delBtn);
        favList.appendChild(li);
    });

    favBtn.classList.toggle('active', currentJoke && favorites.includes(currentJoke));
}

async function getJoke() {
    jokeBtn.disabled = true;
    jokeText.classList.remove('fade-in');
    jokeText.classList.add('fade-out');

    try {
        const response = await fetch('https://icanhazdadjoke.com/', {
            headers: { Accept: 'application/json' }
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();
        currentJoke = data.joke;
        sessionCount += 1;
        jokeCountEl.textContent = sessionCount;

        jokeText.textContent = currentJoke;
        jokeText.classList.remove('fade-out');
        jokeText.classList.add('fade-in');

        copyBtn.disabled = false;
        favBtn.disabled = false;
        favBtn.classList.toggle('active', favorites.includes(currentJoke));

        if (autoTimer) resetProgressBar();
    } catch {
        jokeText.textContent = "Couldn't fetch a joke. Check your connection.";
        jokeText.classList.remove('fade-out');
        showToast('Network error — retry in a moment.');
    } finally {
        jokeBtn.disabled = false;
    }
}

async function copyJoke() {
    if (!currentJoke) return;
    try {
        await navigator.clipboard.writeText(currentJoke);
        showToast('Copied to clipboard');
    } catch {
        showToast('Copy failed');
    }
}

function toggleSaveFavorite() {
    if (!currentJoke) return;
    const idx = favorites.indexOf(currentJoke);
    if (idx >= 0) {
        favorites.splice(idx, 1);
        showToast('Removed from favorites');
    } else {
        favorites.unshift(currentJoke);
        showToast('Saved to favorites');
    }
    saveFavorites();
}

function resetProgressBar() {
    progressStart = Date.now();
    progressBar.style.width = '0%';
}

function toggleAutoPlay() {
    if (autoTimer) {
        clearInterval(autoTimer);
        clearInterval(progressTimer);
        autoTimer = null;
        progressTimer = null;
        autoBtn.classList.remove('active');
        progressTrack.hidden = true;
        showToast('Auto-play paused');
    } else {
        autoBtn.classList.add('active');
        progressTrack.hidden = false;
        getJoke();
        resetProgressBar();

        autoTimer = setInterval(getJoke, AUTO_INTERVAL_MS);
        progressTimer = setInterval(() => {
            const elapsed = Date.now() - progressStart;
            const pct = Math.min(100, (elapsed / AUTO_INTERVAL_MS) * 100);
            progressBar.style.width = `${pct}%`;
        }, 100);
        showToast('Auto-play active (10s)');
    }
}

jokeBtn.addEventListener('click', getJoke);
copyBtn.addEventListener('click', copyJoke);
favBtn.addEventListener('click', toggleSaveFavorite);
autoBtn.addEventListener('click', toggleAutoPlay);

toggleFavsBtn.addEventListener('click', () => {
    const isHidden = favDrawer.hidden;
    favDrawer.hidden = !isHidden;
    drawerArrow.textContent = isHidden ? '▴' : '▾';
    clearFavsBtn.hidden = isHidden || favorites.length === 0;
});

clearFavsBtn.addEventListener('click', () => {
    favorites = [];
    saveFavorites();
    showToast('Favorites cleared');
});

document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT') return;
    if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        getJoke();
    } else if (e.key.toLowerCase() === 'c') {
        copyJoke();
    } else if (e.key.toLowerCase() === 's') {
        toggleSaveFavorite();
    }
});

renderFavorites();
