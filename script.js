document.addEventListener("DOMContentLoaded", () => { const e = { root: null, rootMargin: "0px 0px -100px 0px", threshold: .1 }, t = new IntersectionObserver((e, o) => { e.forEach(e => { e.isIntersecting && (e.target.classList.add("visible"), o.unobserve(e.target)) }) }, e); document.querySelectorAll(".seccion").forEach(e => t.observe(e)) });

document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(seccion => scrollObserver.observe(seccion));
});
