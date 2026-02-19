(function () {
    var menuToggle = document.getElementById('menu-toggle');
    var navLinks = document.getElementById('nav-links');

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener('click', function () {
        navLinks.classList.toggle('is-open');
    });
})();
