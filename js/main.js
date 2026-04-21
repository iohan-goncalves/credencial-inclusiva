document.addEventListener('DOMContentLoaded', () => {

    /* ── MODAL ─────────────────────────────────────────────── */
    const modal = document.getElementById('modal-aviso');
    const btnConfirmar = document.getElementById('modal-confirmar');
    let lastFocusedElement = null;

    const showModal = () => {
        if (!modal) return;
        lastFocusedElement = document.activeElement;
        modal.classList.add('modal--ativo');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        /* foca o box para leitores de tela */
        modal.querySelector('.modal__box')?.focus();
    };

    const hideModal = () => {
        if (!modal) return;
        modal.classList.remove('modal--ativo');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    };

    /* Trap focus no modal */
    modal?.addEventListener('keydown', e => {
        if (e.key === 'Tab') {
            const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (e.shiftKey) { /* Shift + Tab */
                if (document.activeElement === firstElement || document.activeElement === modal.querySelector('.modal__box')) {
                    e.preventDefault();
                    lastElement?.focus();
                }
            } else { /* Tab */
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement?.focus();
                }
            }
        }
    });

    /* Fechar pelo botão */
    btnConfirmar?.addEventListener('click', hideModal);

    /* Fechar ao clicar no backdrop */
    modal?.querySelector('.modal__backdrop')?.addEventListener('click', hideModal);

    /* Fechar com Esc — captura global enquanto modal estiver ativo */
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal?.classList.contains('modal--ativo')) {
            hideModal();
        }
    });

    /* Abre o modal na carga */
    showModal();

    /* ── HEADER SCROLL ──────────────────────────────────────── */
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (header) {
            header.classList.toggle('header--scrolled', window.scrollY > 40);
        }
    }, { passive: true });

    /* ── SMOOTH SCROLL ──────────────────────────────────────── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const href = a.getAttribute('href');

            /* evita querySelector inválido com href="#" */
            if (!href || href === '#') return;

            /* não rola se o modal estiver ativo */
            if (modal?.classList.contains('modal--ativo')) {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            const offset = (header?.offsetHeight || 0) + 12;

            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - offset,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
            });

            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
        });
    });

    /* ── FADE-IN SCROLL ─────────────────────────────────────── */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
        document.querySelectorAll('.ods__card, .card-doc, .hero__card').forEach(el => {
            el.classList.add('visible'); /* Immediately make them visible */
            el.style.willChange = 'auto';
        });
    } else {
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    io.unobserve(e.target);
                    setTimeout(() => {
                        e.target.style.willChange = 'auto';
                    }, 400);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.ods__card, .card-doc, .hero__card').forEach(el => {
            el.classList.add('fade-in');
            io.observe(el);
        });
    }

});
