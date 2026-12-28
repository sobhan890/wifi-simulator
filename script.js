// ?????? ??? ???? ???????? ?????
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.site-header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ???? ???? ??? ????????????? (??? ???? ?? ???????? ????)
document.querySelectorAll('.screenshot-grid img').forEach(img => {
    img.addEventListener('click', function() {
        window.open(this.src, '_blank');
    });
});

// ???? fade-in ???? ??????
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card, .screenshot-grid img, .download-box').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(el);
});

// ???? ??????? ??? ?????
console.log('%c?? Wi-Fi Simulator', 'font-size: 20px; font-weight: bold; color: #64dc8c;');
console.log('%cFan Prototype - Inspired by NowLoading Forever', 'color: #a0a0c0;');