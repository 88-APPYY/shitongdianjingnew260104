function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    
    gsap.from(`#${tabId} .card`, {
        y: 20,
        opacity: 0,
        duration: 0.4,
        stagger: 0.1
    });
}
