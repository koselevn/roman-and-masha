const base = window.location.origin;

if (window.matchMedia('(prefers-color-scheme: light)').matches) { 
    document.documentElement.classList.add('light-theme');

    // logo
    document.querySelectorAll('.header-logo').forEach(img => {
        img.src = `${base}/img/logo_1_SVG_black.svg`;
    })

    document.querySelectorAll('.footer-logo').forEach(img => {
        img.src = `${base}/img/logo_1_SVG_black.svg`;
    })

    document.querySelectorAll('.burger-logo').forEach(img => {
        img.src = `${base}/img/logo_1_SVG_black.svg`;
    })

    document.querySelectorAll('.partners-img-2').forEach(img => {
        img.src = `${base}/img/arena-auto-white.png`;
    })

    // koba img
    const koba = document.querySelector('#koba')
    koba.src = `${base}/img/koba_black.png`;
}