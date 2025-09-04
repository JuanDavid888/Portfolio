document.addEventListener('DOMContentLoaded', ()=>{
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const themeBtn = document.querySelector('.theme-btn');

// menu
    menuBtn?.addEventListener('click', ()=> navLinks.classList.toggle('show'));

// theme
    const saved = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    if(saved) document.documentElement.setAttribute('data-theme', saved);
    themeBtn?.addEventListener('click', ()=>{
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    });

// intersection observer for reveal
    const obs = ('IntersectionObserver' in window) ? new IntersectionObserver((entries)=>{
        entries.forEach(e=>{
        if(e.isIntersecting){
            e.target.classList.add('visible');
            obs.unobserve(e.target);
        }
        });
    }, {threshold: 0.12}) : null;

    document.querySelectorAll('.reveal').forEach(el=> obs?.observe(el));

// small animation on buttons
document.querySelectorAll('.btn').forEach(b=>{
    b.addEventListener('mouseover', ()=> b.style.transform='translateY(-3px)');
    b.addEventListener('mouseout', ()=> b.style.transform='translateY(0)');
    });
});