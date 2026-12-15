// const menuBtn = document.getElementById('menu-btn');
// const sidebar = document.getElementById('sidebar');

// if (menuBtn && sidebar) {
//     menuBtn.addEventListener('click', () => {
//         const isCollapsed = sidebar.classList.toggle('is-collapsed');
//         menuBtn.setAttribute('aria-expanded', String(!isCollapsed));
//     });
// }


// function filterVideos( ){
// }

// ==========================================
// 1. SIDEBAR TOGGLE
// ==========================================
const menuBtn = document.getElementById('menu-btn');
const sidebar = document.getElementById('sidebar');

if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => {
        const isCollapsed = sidebar.classList.toggle('is-collapsed');
        menuBtn.setAttribute('aria-expanded', String(!isCollapsed));
    });
}

// ==========================================
// 2. LIVE VIDEO SEARCH
// ==========================================
const searchForm = document.querySelector('.search-form');
const searchInput = document.getElementById('search-input');
const videoCards = document.querySelectorAll('.video-card');
const noResults = document.getElementById('no-results');

function filterVideos() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    videoCards.forEach((card) => {
        const title = card.querySelector('.video-title').textContent.toLowerCase();
        const channel = card.querySelector('.channel-name').textContent.toLowerCase();
        const matches = title.includes(query) || channel.includes(query);

        if (matches) {
            card.classList.remove('is-hidden');
            visibleCount++;
        } else {
            card.classList.add('is-hidden');
        }
    });

    if (noResults) {
        if (visibleCount === 0) {
            noResults.hidden = false;
        } else {
            noResults.hidden = true;
        }
    }
}

if (searchForm && searchInput) {
    searchInput.addEventListener('input', filterVideos);

    searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
        filterVideos();
    });
}

// ==========================================
// 3. CLICK-TO-WATCH VIDEO PLAYER MODAL
// ==========================================
const videoGrid = document.querySelector('.video-grid');
const videoModal = document.getElementById('video-modal');
const modalVideo = document.getElementById('modal-video');
const modalTitle = document.getElementById('modal-title');
const modalAvatar = document.getElementById('modal-avatar');
const modalChannel = document.getElementById('modal-channel');
const modalStats = document.getElementById('modal-stats');
const closeModalBtn = document.getElementById('close-modal-btn');

if (videoGrid && videoModal) {
    videoGrid.addEventListener('click', (event) => {
        const card = event.target.closest('.video-card');
        if (!card) return;

        event.preventDefault();

        const videoSource = card.querySelector('.video-preview source');
        const title = card.querySelector('.video-title').textContent.trim();
        const channel = card.querySelector('.channel-name').textContent.trim();
        const stats = card.querySelector('.video-stats').textContent.trim();
        const avatar = card.querySelector('.channel-avatar');

        modalTitle.textContent = title;
        modalChannel.textContent = channel;
        modalStats.textContent = stats;
        modalAvatar.src = avatar.src;
        modalAvatar.alt = avatar.alt;
        modalVideo.src = videoSource.src;

        videoModal.showModal();
    });

    closeModalBtn.addEventListener('click', () => {
        videoModal.close();
    });

    videoModal.addEventListener('click', (event) => {
        if (event.target === videoModal) {
            videoModal.close();
        }
    });

    videoModal.addEventListener('close', () => {
        modalVideo.pause();
        modalVideo.removeAttribute('src');
        modalVideo.load();
    });
}