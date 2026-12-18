// Minimal scroll reveal animations for hero section
(function() {
    'use strict';
    
    // Elements to animate
    const elements = [
        { id: '0a8183a9-55c1-466e-8f84-62cc1aa54986', delay: 0 },
        { id: '5c8b217a-0bcf-0b34-3199-884ae90325b4', delay: 0 },
        { id: '083e2ba8-a78a-248e-bad5-8d3ebacf092d', delay: 0 },
        { id: 'c57d164a-1a03-2506-9cad-d29e94cc9e0f', delay: 0 },
        { id: '7f62d6cb-130f-677c-955b-b825de1b5dff', delay: 0 },
        { id: '29c03f1d-05ce-6df5-4695-6464063731f5', delay: 0 }
    ];
    
    // Stagger delays (ms)
    const delays = [0, 50, 100, 150, 200, 250];
    
    // Check if element is in viewport
    function isInViewport(el) {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight || document.documentElement.clientHeight;
        return rect.top <= windowHeight - 100;
    }
    
    // Animate element
    function animateElement(el, delay) {
        setTimeout(() => {
            el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, delay);
    }
    
    // Set initial state
    function init() {
        elements.forEach((item, index) => {
            const el = document.querySelector(`[data-w-id="${item.id}"]`);
            if (el) {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                item.delay = delays[index] || 0;
                item.element = el;
            }
        });
        
        checkScroll();
        window.addEventListener('scroll', checkScroll);
        window.addEventListener('resize', checkScroll);
    }
    
    // Check scroll and animate visible elements
    function checkScroll() {
        elements.forEach(item => {
            if (item.element && item.element.style.opacity !== '1' && isInViewport(item.element)) {
                animateElement(item.element, item.delay);
            }
        });
    }
    
    // Start when page loads
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

function updateReview() {
    const reviews = document.querySelectorAll('.reviews');

    reviews.forEach(paragraph => {
        const textEl = paragraph.querySelector('.review-text');
        const btn = paragraph.querySelector('.toggle-btn');

        let fullHeight = null;
        const wasCollapsed = textEl.classList.contains('collapsed');

        if (wasCollapsed) {
          textEl.classList.remove('collapsed');
        }
        
        fullHeight = textEl.scrollHeight;
        
        if (wasCollapsed) {
          textEl.classList.add('collapsed');
        }
        
        const needsButton = fullHeight > 200;
        
        if (!needsButton) {
            btn.style.display = 'none';
            textEl.classList.remove('collapsed');
            textEl.style.maxHeight = 'none';
        } else {
            let expanded = false;

            textEl.style.maxHeight = '200px';

            btn.onclick = () => {
                if (expanded) {
                    textEl.style.maxHeight = '200px';
                    btn.textContent = 'show more';
                    expanded = false;
                } else {
                    textEl.style.maxHeight = fullHeight + 'px';
                    btn.textContent = 'show less';
                    expanded = true;
                }
            };
        }
    });
}

window.addEventListener('resize', updateReview);
updateReview();
