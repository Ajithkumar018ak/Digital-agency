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
            document.body.style.overflow = 'hidden';
        }
    };

    // Function to close mobile sidebar
    const closeSidebar = () => {
        if (sidebar && overlay) {
            sidebar.classList.remove('open');
            overlay.classList.remove('open');
            // Re-enable background scrolling when closed
            document.body.style.overflow = '';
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

    // Close menu when clicking links in mobile menu list
    const sidebarLinks = document.querySelectorAll('.sidebar-menu .menu-item a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Remove active highlight from others, add to this clicked link
            sidebarLinks.forEach(l => l.parentElement.classList.remove('active'));
            link.parentElement.classList.add('active');
            
            // Close sidebar on mobile after clicking
            closeSidebar();
        });
    });

    // Dynamic bind for Logout buttons
    const logoutLinks = document.querySelectorAll('.menu-item-logout a');
    logoutLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            handleLogout();
        });
    });
});

// --- GLOBAL LOGOUT HANDLER ---
function handleLogout() {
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
