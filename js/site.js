(function () {
    'use strict';

    let contactModal = null;
    let modalTrigger = null;
    let focusTrapHandler = null;

    function isHomePage() {
        const page = document.body.dataset.page;
        if (page === 'home') return true;
        const path = window.location.pathname;
        return path.endsWith('/') || path.endsWith('/index.html') || path === '';
    }

    function homeLink(hash) {
        return isHomePage() ? hash : `index.html${hash}`;
    }

    function setupMobileMenu() {
        const mobileBtn = document.getElementById('mobile-menu-btn');
        if (!mobileBtn) return;

        mobileBtn.addEventListener('click', () => {
            if (document.getElementById('mobile-nav-drawer')) return;

            const nav = document.createElement('div');
            nav.id = 'mobile-nav-drawer';
            nav.className = 'fixed inset-0 z-[200] sigaint-wallpaper-dark md:hidden flex flex-col';
            nav.setAttribute('role', 'dialog');
            nav.setAttribute('aria-modal', 'true');
            nav.setAttribute('aria-label', 'Mobile navigation');
            nav.innerHTML = `
                <div class="px-6 py-5 border-b border-[#677381]/30 flex items-center justify-between bg-black/80 backdrop-blur-md">
                    <a href="index.html" class="flex items-center">
                        <img src="assets/sigaint-logo-white.svg" alt="Sigaint" class="h-8 w-auto">
                    </a>
                    <button type="button" data-action="close-drawer" class="w-11 h-11 flex items-center justify-center text-[#9aa5b1] hover:text-white border border-[#677381]/30 rounded-md text-2xl leading-none" aria-label="Close menu">&times;</button>
                </div>

                <div class="flex-1 px-6 py-10 flex flex-col justify-between overflow-y-auto">
                    <div class="flex flex-col divide-y divide-[#677381]/20">
                        <a href="${homeLink('#capabilities')}" class="py-4 flex items-center justify-between text-xl font-medium text-white hover:text-[#00C9C8] transition-colors">
                            <span>Capabilities</span>
                            <span class="font-mono-tech text-xs text-[#677381]">01</span>
                        </a>
                        <a href="${homeLink('#experience')}" class="py-4 flex items-center justify-between text-xl font-medium text-white hover:text-[#00C9C8] transition-colors">
                            <span>Experience</span>
                            <span class="font-mono-tech text-xs text-[#677381]">02</span>
                        </a>
                        <a href="${homeLink('#engagements')}" class="py-4 flex items-center justify-between text-xl font-medium text-white hover:text-[#00C9C8] transition-colors">
                            <span>Engagements</span>
                            <span class="font-mono-tech text-xs text-[#677381]">04</span>
                        </a>
                        <a href="about.html" class="py-4 flex items-center justify-between text-xl font-medium text-white hover:text-[#00C9C8] transition-colors">
                            <span>About</span>
                            <span class="font-mono-tech text-xs text-[#677381]">05</span>
                        </a>
                        <a href="approach.html" class="py-4 flex items-center justify-between text-xl font-medium text-white hover:text-[#00C9C8] transition-colors">
                            <span>Our Approach</span>
                            <span class="font-mono-tech text-xs text-[#677381]">06</span>
                        </a>
                        <a href="careers.html" class="py-4 flex items-center justify-between text-xl font-medium text-white hover:text-[#00C9C8] transition-colors">
                            <span>Careers</span>
                            <span class="font-mono-tech text-xs text-[#677381]">07</span>
                        </a>
                    </div>

                    <div class="pt-8 space-y-4">
                        <button type="button" data-action="consultation"
                                class="btn-primary w-full py-4 px-6 text-base">
                            <span>Request Consultation</span>
                            <i class="fa-solid fa-arrow-right text-sm"></i>
                        </button>
                        <p class="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#677381] text-center">
                            Australian Owned • Remote-First
                        </p>
                    </div>
                </div>
            `;

            document.body.appendChild(nav);
            document.body.style.overflow = 'hidden';

            const closeDrawer = () => {
                nav.remove();
                document.body.style.overflow = '';
            };

            nav.querySelector('[data-action="close-drawer"]').addEventListener('click', closeDrawer);

            nav.querySelector('[data-action="consultation"]').addEventListener('click', () => {
                closeDrawer();
                showContactModal();
            });

            nav.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', closeDrawer);
            });
        });
    }

    function showContactModal() {
        contactModal = document.getElementById('contact-modal');
        if (!contactModal) return;

        modalTrigger = document.activeElement;

        contactModal.classList.remove('hidden');
        contactModal.classList.add('flex');
        document.body.style.overflow = 'hidden';

        focusTrapHandler = (e) => {
            if (e.key !== 'Tab') return;
            const focusable = contactModal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            if (focusable.length === 0) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };
        contactModal.addEventListener('keydown', focusTrapHandler);

        setTimeout(() => {
            const firstInput = document.getElementById('full-name');
            if (firstInput) firstInput.focus();
        }, 180);
    }

    function hideContactModal() {
        if (contactModal) {
            contactModal.classList.remove('flex');
            contactModal.classList.add('hidden');
            document.body.style.overflow = '';
            if (focusTrapHandler) {
                contactModal.removeEventListener('keydown', focusTrapHandler);
                focusTrapHandler = null;
            }
        }
        if (modalTrigger) {
            modalTrigger.focus();
            modalTrigger = null;
        }
    }

    function submitContactForm(e) {
        e.preventDefault();

        const goalLabels = {
            'platform-modernisation': 'Platform modernisation',
            'zero-trust': 'Security architecture implementation',
            'security-audit': 'Security audit & compliance review',
            'gitops': 'Automation & delivery strategy',
            'ongoing-support': 'Ongoing platform partnership / retainer',
            'other': 'Other'
        };

        const fullName = document.getElementById('full-name').value.trim();
        const email = document.getElementById('email').value.trim();
        const organisation = document.getElementById('organisation').value.trim();
        const role = document.getElementById('role').value.trim();
        const goal = document.getElementById('goal').value;
        const message = document.getElementById('message').value.trim();

        const goalText = goalLabels[goal] || goal;
        const body = [
            'Consultation request',
            '',
            `Name: ${fullName}`,
            `Email: ${email}`,
            `Organisation: ${organisation}`,
            role ? `Role: ${role}` : null,
            `Objective: ${goalText}`,
            message ? '' : null,
            message ? 'Additional details:' : null,
            message || null
        ].filter(line => line !== null).join('\n');

        const mailto = `mailto:consultation@sigaint.au?subject=${encodeURIComponent('Consultation Request')}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
        hideContactModal();
    }

    function setupContactModal() {
        const modal = document.getElementById('contact-modal');
        if (!modal) return;

        modal.addEventListener('click', (event) => {
            if (event.target.id === 'contact-modal') hideContactModal();
        });

        const form = document.getElementById('contact-form');
        if (form) {
            form.addEventListener('submit', submitContactForm);
        }

        document.querySelectorAll('[data-action="consultation"]').forEach(btn => {
            btn.addEventListener('click', showContactModal);
        });

        modal.querySelectorAll('[data-action="close-modal"]').forEach(closeBtn => {
            closeBtn.addEventListener('click', hideContactModal);
        });
    }

    function setupKeyboardControls() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const drawer = document.getElementById('mobile-nav-drawer');
                if (drawer) {
                    drawer.remove();
                    document.body.style.overflow = '';
                    return;
                }
                if (contactModal && !contactModal.classList.contains('hidden')) {
                    hideContactModal();
                }
            }

            if (e.key === '/' && document.activeElement && document.activeElement.tagName === 'BODY') {
                e.preventDefault();
                showContactModal();
            }
        });
    }

    function setupSmoothScroll() {
        document.querySelectorAll('a[href*="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                const hashIndex = href.indexOf('#');
                if (hashIndex === -1) return;

                const hash = href.slice(hashIndex);
                const isSamePage = href === hash || href.endsWith(window.location.pathname.split('/').pop() + hash);

                if (!isSamePage && !isHomePage()) return;

                const target = document.querySelector(hash);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    function markActiveNav() {
        const currentPage = document.body.dataset.page;
        if (!currentPage || currentPage === 'home') return;

        document.querySelectorAll('[data-nav-page]').forEach(link => {
            if (link.dataset.navPage === currentPage) {
                link.classList.add('active');
            }
        });
    }

    function fixHomeNavLinks() {
        if (!isHomePage()) return;

        document.querySelectorAll('#site-nav a[href^="index.html#"]').forEach(link => {
            link.setAttribute('href', link.getAttribute('href').replace('index.html', ''));
        });
    }

    function init() {
        fixHomeNavLinks();
        setupMobileMenu();
        setupContactModal();
        setupKeyboardControls();
        setupSmoothScroll();
        markActiveNav();
    }

    window.Sigaint = {
        init,
        showContactModal,
        hideContactModal
    };
})();
