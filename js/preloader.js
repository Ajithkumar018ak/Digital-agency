/*
 * STACKLY Premium Preloader Logic
 * Features: Dynamic SVG hand injection, sequential finger-tapping animations, subtle particles
 */

(function() {
    // 1. Lock scrolling immediately to prevent user interaction during preloader
    if (document.body) {
        document.body.style.overflow = 'hidden';
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            document.body.style.overflow = 'hidden';
        });
    }

    // 2. Main Initialization
    function init() {
        if (document.getElementById('preloader')) return;

        // Create preloader overlay
        const preloader = document.createElement('div');
        preloader.id = 'preloader';
        preloader.className = 'preloader';

        // Inject preloader content including the new flat style SVG tapping hand
        preloader.innerHTML = `
            <!-- Soft subtle blue and purple background glows -->
            <div class="preloader-bg-glow">
                <div class="glow-overlay glow-blue"></div>
                <div class="glow-overlay glow-purple"></div>
            </div>
            
            <!-- Floating tiny particles container -->
            <div class="preloader-particles" id="preloader-particles"></div>
            
            <!-- Central branding & loader content -->
            <div class="preloader-content">
                
                <!-- SVG Tapping Hand Loader (4 fingers, 1 thumb) -->
                <div class="tap-loader-container">
                    <svg class="tap-hand" viewBox="0 0 160 110">
                        <!-- Palm base -->
                        <path class="hand-palm" d="M 32,82 C 32,92 40,98 55,98 L 125,98 C 135,98 143,92 143,82 L 138,62 Q 112,67 85,62 L 37,62 Z" />
                        
                        <!-- Thumb -->
                        <rect class="hand-thumb" x="20" y="52" width="16" height="30" rx="8" transform="rotate(-35 28 67)" />
                        
                        <!-- Fingers (1 to 4: Index, Middle, Ring, Pinky) -->
                        <rect class="hand-finger finger-1" x="50" y="18" width="16" height="49" rx="8" />
                        <rect class="hand-finger finger-2" x="72" y="10" width="16" height="57" rx="8" />
                        <rect class="hand-finger finger-3" x="94" y="15" width="16" height="52" rx="8" />
                        <rect class="hand-finger finger-4" x="116" y="25" width="16" height="42" rx="8" />
                    </svg>
                </div>
                
                <!-- STACKLY Branding -->
                <h1 class="preloader-logo">STACKLY</h1>
                
                <!-- Loading text status -->
                <p class="preloader-subtitle" id="preloader-subtitle">Loading Digital Experience.</p>
            </div>
        `;

        // Prepend preloader directly to body
        document.body.prepend(preloader);

        // Run animators
        createSubtleParticles();
        startSubtitleAnimation();
        startExitTimer();
    }

    // 3. Generate tiny, non-distracting floating particles
    function createSubtleParticles() {
        const container = document.getElementById('preloader-particles');
        if (!container) return;

        const particleCount = 20; // Subtle density
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            // Tiny dimensions (1px to 3px)
            const size = Math.random() * 2 + 1; 
            const left = Math.random() * 100; // 0% to 100%
            const duration = Math.random() * 6 + 6; // slow, relaxed float speed (6s to 12s)
            const delay = Math.random() * -12; // stagger starts
            const opacity = Math.random() * 0.3 + 0.15; // low opacity

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${left}%`;
            particle.style.opacity = opacity;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `${delay}s`;

            container.appendChild(particle);
        }
    }

    // 4. Animate Ellipsis cycle: Loading Digital Experience. -> Loading Digital Experience.. -> Loading Digital Experience...
    function startSubtitleAnimation() {
        const subEl = document.getElementById('preloader-subtitle');
        if (!subEl) return;

        let dotCount = 1;
        const interval = setInterval(() => {
            if (!document.getElementById('preloader')) {
                clearInterval(interval);
                return;
            }
            dotCount = (dotCount % 3) + 1;
            subEl.textContent = `Loading Digital Experience${'.'.repeat(dotCount)}`;
        }, 500);
    }

    // 5. Preloader Exit Sequencer (2.5s duration + 300ms pause)
    function startExitTimer() {
        const preloader = document.getElementById('preloader');
        if (!preloader) return;

        // Run for exactly 2.5 seconds (2500ms)
        setTimeout(() => {
            // Pause 300ms before fading out
            setTimeout(() => {
                // Exit transition: Fade out (opacity 0) and Scale down (scale 0.95)
                preloader.classList.add('preloader-exit');

                // Re-enable page scrolling
                document.body.style.overflow = '';

                // Dispatch Custom Event for other scripts
                window.dispatchEvent(new CustomEvent('pageLoaded'));

                // Remove preloader node after exit transition completes (0.8 seconds)
                setTimeout(() => {
                    if (preloader.parentNode) {
                        preloader.parentNode.removeChild(preloader);
                    }
                }, 800);
            }, 300);
        }, 2500);
    }

    // 6. Prevent browser-injected visual search overlays (Edge/Chrome/etc.) and draggable search triggers
    function setupBrowserOverlayPrevention() {
        function processImage(img) {
            if (img.tagName === 'IMG') {
                img.setAttribute('disable-visual-search', 'true');
                img.setAttribute('draggable', 'false');
            }
        }

        // Run on currently available images
        document.querySelectorAll('img').forEach(processImage);

        // Observe document tree to automatically cover dynamically loaded dashboard images
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        if (node.tagName === 'IMG') {
                            processImage(node);
                        } else {
                            node.querySelectorAll('img').forEach(processImage);
                        }
                    }
                });
            });
        });

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true
        });
    }

    // 7. Bind to ready state or DOMContentLoaded
    if (document.readyState === 'interactive' || document.readyState === 'complete') {
        init();
        setupBrowserOverlayPrevention();
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            init();
            setupBrowserOverlayPrevention();
        });
    }
})();
