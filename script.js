document.addEventListener("DOMContentLoaded", () => {
    // 1. Status Text
    const statusEl = document.getElementById('status-text');
    if (statusEl) statusEl.innerText = config.statusText;

    // 2. Discord Links
    document.querySelectorAll('.discord-link').forEach(btn => {
        btn.href = config.discordLink;
        btn.target = "_blank";
    });

    // 3. Download Button
    const downloadBtn = document.getElementById('download-btn');
    if (downloadBtn) {
        downloadBtn.href = config.downloadLink;
        downloadBtn.target = "_blank";
    }

    // 4. Update Timeline (Home Page)
    const timelineContainer = document.getElementById('timeline-container');
    if (timelineContainer) {
        config.updates.forEach((update, index) => {
            const item = document.createElement('div');
            item.className = 'timeline-item';
            item.style.animationDelay = `${index * 0.2}s`; 
            item.innerHTML = `
                <div class="timeline-date">${update.date}</div>
                <div class="timeline-title">${update.title}</div>
                <div class="timeline-desc">${update.desc}</div>
            `;
            timelineContainer.appendChild(item);
        });
    }

    // 5. Scroll Reveal Animation for all containers
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.container, .glass').forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
        observer.observe(el);
    });
});
