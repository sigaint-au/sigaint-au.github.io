(function () {
    'use strict';

    const PARTIALS = {
        'site-nav': 'partials/nav.html',
        'site-footer': 'partials/footer.html',
        'site-contact-modal': 'partials/contact-modal.html'
    };

    const FALLBACKS = {
        'site-nav': `<header class="sticky top-0 z-50">
    <div class="hidden md:block bg-[#080b0e] border-b border-white/10 text-xs text-[#9aa5b1]">
        <div class="max-w-7xl mx-auto px-6 lg:px-10 h-9 flex items-center justify-between">
            <div class="flex items-center gap-6">
                <span>Australia</span>
                <span class="text-white/20">|</span>
                <span>Australian Owned &amp; Operated</span>
            </div>
            <div class="flex items-center gap-6">
                <a href="https://corvus.sigaint.au" target="_blank" rel="noopener" class="hover:text-white transition-colors">Corvus</a>
                <a href="https://github.com/sigaint-au" target="_blank" rel="noopener" class="hover:text-white transition-colors">GitHub</a>
                <a href="mailto:hello@sigaint.au" class="hover:text-white transition-colors">hello@sigaint.au</a>
            </div>
        </div>
    </div>
    <nav class="site-navbar">
        <div class="max-w-7xl mx-auto px-6 lg:px-10">
            <div class="h-20 flex items-center justify-between gap-8">
                <a href="index.html" class="flex items-center shrink-0" aria-label="Sigaint home">
                    <img src="assets/sigaint-logo-white.svg" alt="Sigaint" class="h-8 sm:h-9 w-auto">
                </a>
                <div class="hidden md:flex items-center gap-x-8">
                    <a href="index.html#capabilities" class="nav-link">Expertise</a>
                    <a href="index.html#engagements" class="nav-link">Engagements</a>
                    <a href="about.html" data-nav-page="about" class="nav-link">About</a>
                    <a href="approach.html" data-nav-page="approach" class="nav-link">Approach</a>
                    <a href="careers.html" data-nav-page="careers" class="nav-link">Careers</a>
                </div>
                <div class="flex items-center gap-x-3">
                    <button type="button" data-action="consultation" class="hidden md:inline-flex btn-primary px-6 py-2.5 text-sm"><span>Contact us</span></button>
                    <button type="button" id="mobile-menu-btn" class="md:hidden w-11 h-11 flex items-center justify-center text-[#c8d0d8] hover:text-white border border-white/20 transition-colors" aria-label="Open menu"><i class="fa-solid fa-bars text-lg"></i></button>
                </div>
            </div>
        </div>
    </nav>
</header>`,
        'site-footer': `<footer class="bg-black border-t border-white/15 text-[#9aa5b1]">
    <div class="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div class="md:col-span-5">
                <a href="index.html" class="inline-block mb-6" aria-label="Sigaint home">
                    <img src="assets/sigaint-logo-white.svg" alt="Sigaint" class="h-8 w-auto">
                </a>
                <p class="text-sm leading-relaxed text-[#9aa5b1] max-w-sm">Australian infrastructure and security consultancy supporting government, critical infrastructure, and regulated enterprises.</p>
                <div class="mt-6 text-xs uppercase tracking-[0.14em] text-[#677381]">Australia-wide • Remote-first delivery</div>
            </div>
            <div class="md:col-span-2">
                <div class="text-xs font-semibold uppercase tracking-[0.14em] text-white mb-5">Expertise</div>
                <ul class="space-y-3 text-sm">
                    <li><a href="index.html#capabilities" class="hover:text-white transition-colors">Fields of Expertise</a></li>
                    <li><a href="index.html#experience" class="hover:text-white transition-colors">Sectors &amp; Assurance</a></li>
                    <li><a href="index.html#products" class="hover:text-white transition-colors">Corvus</a></li>
                    <li><a href="index.html#engagements" class="hover:text-white transition-colors">Engagement Models</a></li>
                </ul>
            </div>
            <div class="md:col-span-2">
                <div class="text-xs font-semibold uppercase tracking-[0.14em] text-white mb-5">Organisation</div>
                <ul class="space-y-3 text-sm">
                    <li><a href="about.html" class="hover:text-white transition-colors">About Sigaint</a></li>
                    <li><a href="approach.html" class="hover:text-white transition-colors">Our Approach</a></li>
                    <li><a href="careers.html" class="hover:text-white transition-colors">Careers</a></li>
                </ul>
            </div>
            <div class="md:col-span-3">
                <div class="text-xs font-semibold uppercase tracking-[0.14em] text-white mb-5">Contact</div>
                <ul class="space-y-3 text-sm">
                    <li><a href="mailto:consultation@sigaint.au" class="hover:text-white transition-colors">consultation@sigaint.au</a></li>
                    <li><a href="mailto:hello@sigaint.au" class="hover:text-white transition-colors">hello@sigaint.au</a></li>
                    <li><a href="https://sigaint.au" class="hover:text-white transition-colors">sigaint.au</a></li>
                    <li><a href="https://github.com/sigaint-au" target="_blank" rel="noopener" class="hover:text-white transition-colors">github.com/sigaint-au</a></li>
                </ul>
            </div>
        </div>
    </div>
    <div class="border-t border-white/10 bg-[#050709]">
        <div class="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#677381]">
            <div class="flex items-center gap-3">
                <img src="assets/sigaint-icon.svg" alt="" aria-hidden="true" class="h-4 w-auto invert opacity-75">
                <span class="text-[#9aa5b1]">Sigaint Pty Ltd</span>
                <span class="hidden sm:inline">—</span>
                <span class="hidden sm:inline">Infrastructure &amp; Security Consulting</span>
            </div>
            <div>© 2026 Sigaint Pty Ltd. All rights reserved.</div>
        </div>
    </div>
</footer>`,
        'site-contact-modal': `<div id="contact-modal" class="hidden fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm items-center justify-center p-4 sm:p-6 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
    <div class="modal bg-[#080c10] border border-white/20 w-full max-w-xl shadow-2xl overflow-hidden my-auto" onclick="event.stopImmediatePropagation()">
        <div class="px-6 sm:px-8 pt-7 pb-5 border-b border-white/15 flex items-start justify-between gap-4 bg-black">
            <div>
                <div class="kicker-on-dark mb-2">Direct Consultation</div>
                <h2 class="font-semibold text-2xl tracking-tight text-white" id="contact-modal-title">Request a consultation</h2>
                <p class="text-sm text-[#9aa5b1] mt-1">Complete the form to open a pre-filled email to <span class="text-white">consultation@sigaint.au</span></p>
            </div>
            <button type="button" data-action="close-modal" class="w-10 h-10 shrink-0 border border-white/20 text-[#9aa5b1] hover:text-white hover:border-[#00C9C8] flex items-center justify-center text-2xl leading-none transition-colors" aria-label="Close">&times;</button>
        </div>
        <form id="contact-form" class="p-6 sm:p-8 space-y-5">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label for="full-name" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#9aa5b1] mb-2">Full Name</label><input type="text" id="full-name" required class="sigaint-input" placeholder="Alex Rivera"></div>
                <div><label for="email" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#9aa5b1] mb-2">Work Email</label><input type="email" id="email" required class="sigaint-input" placeholder="you@agency.gov.au"></div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label for="organisation" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#9aa5b1] mb-2">Organisation</label><input type="text" id="organisation" required class="sigaint-input" placeholder="Department of Infrastructure"></div>
                <div><label for="role" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#9aa5b1] mb-2">Role</label><input type="text" id="role" class="sigaint-input" placeholder="CTO / CISO / Head of Platform"></div>
            </div>
            <div>
                <label for="goal" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#9aa5b1] mb-2">Objective</label>
                <select id="goal" required class="sigaint-input">
                    <option value="">Select an option...</option>
                    <option value="platform-modernisation">Platform modernisation</option>
                    <option value="zero-trust">Security architecture implementation</option>
                    <option value="security-audit">Security audit &amp; compliance review</option>
                    <option value="gitops">Automation &amp; delivery strategy</option>
                    <option value="ongoing-support">Ongoing platform partnership / retainer</option>
                    <option value="other">Something else</option>
                </select>
            </div>
            <div><label for="message" class="block text-xs font-semibold uppercase tracking-[0.12em] text-[#9aa5b1] mb-2">Additional Details (Optional)</label><textarea id="message" rows="3" class="sigaint-input resize-y" placeholder="Describe your current environment, timeline, or compliance requirements..."></textarea></div>
            <div class="pt-2">
                <button type="submit" class="btn-primary w-full py-3.5 px-6 text-sm uppercase tracking-wider"><span>Open Pre-filled Email</span></button>
                <p class="text-xs text-center text-[#677381] mt-3.5">Your default email client will open with these details pre-populated.</p>
            </div>
        </form>
    </div>
</div>`
    };

    async function loadPartial(id, url) {
        const container = document.getElementById(id);
        if (!container) return;

        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`Failed to load ${url}`);
            container.innerHTML = await response.text();
        } catch (err) {
            if (FALLBACKS[id]) {
                container.innerHTML = FALLBACKS[id];
            } else {
                console.error(`[Sigaint] Could not load partial: ${url}`, err);
            }
        }
    }

    async function loadLayout() {
        await Promise.all(
            Object.entries(PARTIALS).map(([id, url]) => loadPartial(id, url))
        );

        if (window.Sigaint) {
            window.Sigaint.init();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadLayout);
    } else {
        loadLayout();
    }
})();
