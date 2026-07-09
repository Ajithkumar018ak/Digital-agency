/*
 * Premium Digital Agency Website
 * Core Interactivity Script
 * Authors: Antigravity pair programming
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- STICKY NAV ON SCROLL ---
    const header = document.getElementById('header');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once at start in case of refresh

    // --- MOBILE MENU TOGGLE ---
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');

    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            mobileNav.classList.toggle('open');

            // Toggle Body Scroll Lock
            if (mobileNav.classList.contains('open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when clicking links
        const mobileLinks = mobileNav.querySelectorAll('.mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                mobileNav.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // --- MOBILE DROPDOWN TOGGLE ---
    const mobileDropdownBtn = document.querySelector('.mobile-dropdown-btn');
    const mobileDropdownMenu = document.querySelector('.mobile-dropdown-menu');

    if (mobileDropdownBtn && mobileDropdownMenu) {
        mobileDropdownBtn.addEventListener('click', () => {
            mobileDropdownMenu.classList.toggle('show');
            const icon = mobileDropdownBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-chevron-down');
                icon.classList.toggle('fa-chevron-up');
            }
        });
    }

    // --- SET ACTIVE MENU LINK ---
    const currentPath = window.location.pathname;
    const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';

    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        if (link) {
            const href = link.getAttribute('href');
            if (href === pageName) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        }
    });

    const mobileItems = document.querySelectorAll('.mobile-item');
    mobileItems.forEach(item => {
        const link = item.querySelector('.mobile-link');
        if (link) {
            const href = link.getAttribute('href');
            if (href === pageName) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        }
    });

    // --- SMOOTH SCROLLING FOR HASH LINKS ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- NEWSLETTER FORM SUBMIT ---
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('.newsletter-input');
            if (input && input.value.trim() !== '') {
                alert(`Thank you for subscribing! Newsletter updates will be sent to ${input.value}`);
                input.value = '';
            }
        });
    }
});



const hamburger = document.getElementById("hamburger");
const mobileOverlay = document.getElementById("mobileOverlay");
const mobileSidebar = document.getElementById("mobileSidebar");
const closeSidebar = document.getElementById("closeSidebar");

hamburger.addEventListener("click", () => {
    mobileOverlay.classList.add("active");
    mobileSidebar.classList.add("active");
    document.body.style.overflow = "hidden";
});

closeSidebar.addEventListener("click", () => {
    mobileOverlay.classList.remove("active");
    mobileSidebar.classList.remove("active");
    document.body.style.overflow = "auto";
});

mobileOverlay.addEventListener("click", function (e) {
    if (e.target === mobileOverlay) {
        mobileOverlay.classList.remove("active");
        mobileSidebar.classList.remove("active");
        document.body.style.overflow = "auto";
    }
});




// Auto Active Navigation
document.addEventListener("DOMContentLoaded", () => {

    const currentPage = window.location.pathname.split("/").pop();

    // Desktop Menu
    document.querySelectorAll(".nav-link").forEach(link => {
        link.parentElement.classList.remove("active");

        if (link.getAttribute("href") === currentPage) {
            link.parentElement.classList.add("active");
        }
    });

    // Mobile Menu
    document.querySelectorAll(".mobile-link").forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });

});