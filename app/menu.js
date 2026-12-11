// menu.js — mobile navigation toggle. Does nothing on pages without a menu.
const menuBtn = document.getElementById('mobile-menu');
const navContent = document.getElementById('nav-content');

if (menuBtn && navContent) {
    const setOpen = function (open) {
        navContent.classList.toggle('active', open);
        menuBtn.classList.toggle('is-active', open);
        menuBtn.setAttribute('aria-expanded', String(open));
    };

    menuBtn.addEventListener('click', function () {
        setOpen(!navContent.classList.contains('active'));
    });

    navContent.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            setOpen(false);
        });
    });
}
