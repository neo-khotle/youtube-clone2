
// 1. SIDEBAR TOGGLE (MANUAL FEATURE)

const menuBtn = document.getElementById('menu-btn');
const drawerCloseBtn = document.getElementById('drawer-close-btn');
const sidebar = document.getElementById('sidebar');
const sidebarBackdrop = document.getElementById('sidebar-backdrop');

function openMobileDrawer() {
    sidebar.classList.add('is-mobile-open');
    sidebarBackdrop.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
}

function closeMobileDrawer() {
    sidebar.classList.remove('is-mobile-open');
    sidebarBackdrop.hidden = true;
    if (window.innerWidth < 1024) {
        menuBtn.setAttribute('aria-expanded', 'false');
    }
}

if (menuBtn && sidebar && sidebarBackdrop) {
    // Sync initial aria-expanded for mobile/tablet vs desktop
    if (window.innerWidth < 1024) {
        menuBtn.setAttribute('aria-expanded', 'false');
    }

    menuBtn.addEventListener('click', () => {
        if (window.innerWidth >= 1024) {
            const isCollapsed = sidebar.classList.toggle('is-collapsed');
            menuBtn.setAttribute('aria-expanded', String(!isCollapsed));
        } else if (sidebar.classList.contains('is-mobile-open')) {
            closeMobileDrawer();
        } else {
            openMobileDrawer();
        }
    });

    if (drawerCloseBtn) {
        drawerCloseBtn.addEventListener('click', closeMobileDrawer);
    }

    sidebarBackdrop.addEventListener('click', closeMobileDrawer);

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && sidebar.classList.contains('is-mobile-open')) {
            closeMobileDrawer();
        }
    });
}

// 2. LIVE VIDEO SEARCH & MOBILE SEARCH BAR

const siteHeader = document.querySelector('.site-header');
const searchForm = document.querySelector('.search-form');
const searchInput = document.getElementById('search-input');
const searchBackBtn = document.getElementById('search-back-btn');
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

if (searchForm && searchInput && siteHeader) {
    searchInput.addEventListener('input', filterVideos);

    searchForm.addEventListener('submit', (event) => {
        event.preventDefault();

        // On mobile, first tap on the magnifying glass opens the search bar
        if (window.innerWidth <= 767 && !siteHeader.classList.contains('is-search-open')) {
            siteHeader.classList.add('is-search-open');
            searchInput.focus();
            return;
        }

        filterVideos();
    });
}

if (searchBackBtn && siteHeader && searchInput) {
    searchBackBtn.addEventListener('click', () => {
        siteHeader.classList.remove('is-search-open');
        // Remove the next two lines if you want to keep filtered results after closing search
        searchInput.value = '';
        filterVideos();
    });
}

// Clean up mobile states if the user resizes the window
window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024 && sidebar) {
        closeMobileDrawer();
        menuBtn.setAttribute('aria-expanded', String(!sidebar.classList.contains('is-collapsed')));
    }

    if (window.innerWidth > 767 && siteHeader) {
        siteHeader.classList.remove('is-search-open');
    }
});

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