// 點擊導覽列時，平滑移動到對應區塊
document.querySelectorAll('nav a, .logo, .main-button, .back-top').forEach(function(link) {
    link.addEventListener('click', function(event) {
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
