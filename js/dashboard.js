/*
 * STACKLY Premium Dashboard Interactivity Script
 * Controls mobile responsive sidebar navigation drawer and overlays
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- SIDEBAR DRAWER INTERACTIONS ---
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const sidebarCloseBtn = document.getElementById('sidebar-close-btn');
    
    const sidebar = document.getElementById('dash-sidebar');
    const overlay = document.getElementById('dash-overlay');

    // Function to open mobile sidebar
    const openSidebar = () => {
        if (sidebar && overlay) {
            sidebar.classList.add('open');
            overlay.classList.add('open');
            // Disable background scrolling when open
            document.body.classList.add('sidebar-open');
            document.body.style.overflow = 'hidden';
            document.body.style.touchAction = 'none';
        }
    };

    // Function to close mobile sidebar
    const closeSidebar = () => {
        if (sidebar && overlay) {
            sidebar.classList.remove('open');
            overlay.classList.remove('open');
            // Re-enable background scrolling when closed
            document.body.classList.remove('sidebar-open');
            document.body.style.overflow = '';
            document.body.style.touchAction = '';
        }
    };

    // Listeners for triggers
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', openSidebar);
    }

    if (sidebarCloseBtn) {
        sidebarCloseBtn.addEventListener('click', closeSidebar);
    }

    if (overlay) {
        overlay.addEventListener('click', closeSidebar);
    }

    // Function to switch tabs dynamically
    const switchTab = (tabName) => {
        const item = document.querySelector(`.sidebar-menu .menu-item[data-tab="${tabName}"]`);
        if (!item) return;

        // Update active class on sidebar
        document.querySelectorAll('.sidebar-menu .menu-item').forEach(mi => mi.classList.remove('active'));
        item.classList.add('active');

        // Toggle tab content visibility
        document.querySelectorAll('.dash-tab-content').forEach(tab => {
            tab.classList.remove('active');
            tab.style.display = 'none';
        });
        const activeTab = document.getElementById(`tab-${tabName}`);
        if (activeTab) {
            activeTab.classList.add('active');
            activeTab.style.display = 'block';
        }
    };

    // Expose globally for quick transitions
    window.switchTab = switchTab;

    // Close menu when clicking links in mobile menu list
    const sidebarLinks = document.querySelectorAll('.sidebar-menu .menu-item a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const item = link.parentElement;
            const tabName = item.getAttribute('data-tab');
            if (tabName) {
                e.preventDefault();
                switchTab(tabName);
            }
            if (window.innerWidth <= 1024) {
                closeSidebar();
            }
        });
    });

    // Dynamic bind for Logout buttons
    const logoutLinks = document.querySelectorAll('.menu-item-logout a');
    logoutLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            handleLogout();
            if (window.innerWidth <= 1024) {
                closeSidebar();
            }
        });
    });

    // Auto-close sidebar when screen width changes to desktop (> 1024px)
    window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
            closeSidebar();
        }
    });

    // --- DYNAMIC PROFILE NAME & INITIALS AVATAR ---
    const loggedInName = localStorage.getItem('stackly_logged_in_name');
    if (loggedInName) {
        // Replace name
        const nameEl = document.querySelector('.profile-name');
        if (nameEl) {
            nameEl.textContent = loggedInName;
        }

        // Show initials avatar
        const avatarImg = document.querySelector('.profile-avatar');
        if (avatarImg) {
            // Generate initials
            const words = loggedInName.trim().split(/\s+/);
            let initials = '';
            if (words.length > 0 && words[0]) {
                initials += words[0][0].toUpperCase();
                if (words.length > 1 && words[words.length - 1]) {
                    initials += words[words.length - 1][0].toUpperCase();
                }
            }
            initials = initials.slice(0, 2);

            // Create initials container
            const initialsDiv = document.createElement('div');
            initialsDiv.className = 'profile-avatar-initials';
            initialsDiv.textContent = initials;
            
            // Replace img with initials div
            avatarImg.parentNode.replaceChild(initialsDiv, avatarImg);
        }
    }
});

// --- GLOBAL LOGOUT HANDLER ---
function handleLogout() {
    // Clear stored login name
    localStorage.removeItem('stackly_logged_in_name');
    
    // Show a quick premium feedback delay before routing
    const logoutBtns = document.querySelectorAll('.menu-item-logout a');
    logoutBtns.forEach(btn => {
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Logging out...';
    });
    
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 600); // 600ms fade-out logout delay for premium UX
}

// Expose globally
window.handleLogout = handleLogout;

// --- REDIRECT UNIMPLEMENTED FEATURES TO 404 ---
document.addEventListener('click', (e) => {
    // Find nearest clickable target (links, buttons, or custom interactive elements)
    const target = e.target.closest('a, button, [style*="cursor"], .cal-day.has-event');
    if (!target) return;

    const tagName = target.tagName;
    const id = target.id;
    const onclick = target.getAttribute('onclick');

    // Ignore interactive form controls and labels to allow normal editing/input interactions
    if (['INPUT', 'TEXTAREA', 'SELECT', 'OPTION', 'LABEL'].includes(tagName)) {
        return;
    }

    // Allow core layout interactive items
    if (id === 'hamburger-btn' || id === 'sidebar-close-btn' || id === 'dash-overlay') {
        return;
    }

    // Allow tab switching
    if (target.closest('.menu-item[data-tab]') || (onclick && onclick.includes('switchTab'))) {
        return;
    }

    // Allow logout
    if (onclick && onclick.includes('handleLogout')) {
        return;
    }

    // Allow real local HTML page links (like index.html)
    if (tagName === 'A') {
        const href = target.getAttribute('href');
        if (href && href !== '#' && !href.startsWith('javascript:void(0)')) {
            return;
        }
    }

    // Otherwise, redirect the unimplemented button/link/feature to 404.html
    e.preventDefault();
    e.stopPropagation();
    window.location.href = '404.html';
}, true);
