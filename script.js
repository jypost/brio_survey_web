document.addEventListener('DOMContentLoaded', function() {
    const tabTriggers = document.querySelectorAll('.tab-trigger');
    const tabContents = document.querySelectorAll('.tab-content');

    tabTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');

            // Remove active class from all triggers
            tabTriggers.forEach(t => {
                t.classList.remove('active');
                const badge = t.querySelector('.badge');
                if (badge) {
                    badge.classList.remove('badge-secondary');
                    badge.classList.add('badge-outline');
                }
            });

            // Add active class to clicked trigger
            this.classList.add('active');
            const activeBadge = this.querySelector('.badge');
            if (activeBadge) {
                activeBadge.classList.remove('badge-outline');
                activeBadge.classList.add('badge-secondary');
            }

            // Hide all tab contents
            tabContents.forEach(content => {
                content.classList.remove('active');
            });

            // Show target tab content
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // Add click handlers for buttons
    const primaryButton = document.querySelector('.btn-primary');
    const secondaryButton = document.querySelector('.btn-secondary');

    if (primaryButton) {
        primaryButton.addEventListener('click', function() {
            window.open('http://www.alphaq.biz/aq/aq05c?kc=solarenergy', '_blank');
        });
    }

    if (secondaryButton) {
        secondaryButton.addEventListener('click', function() {
            alert('설문조사 페이지로 이동합니다!');
        });
    }
});

// Toggle content function
function toggleContent(contentId) {
    const content = document.getElementById(contentId);
    const button = event.target.closest('.toggle-btn');
    
    if (content.classList.contains('collapsed')) {
        // Show content
        content.classList.remove('collapsed');
        button.classList.remove('collapsed');
    } else {
        // Hide content
        content.classList.add('collapsed');
        button.classList.add('collapsed');
    }
}