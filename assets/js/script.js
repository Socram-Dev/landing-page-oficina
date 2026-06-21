const menuToggle = document.getElementById('menuToggle');
const menuLinks = document.getElementById('menuLinks');
 
menuToggle.addEventListener('click', () => {
    const aberto = menuLinks.classList.toggle('aberto');
    menuToggle.classList.toggle('ativo');
    menuToggle.setAttribute('aria-expanded', aberto);
});
 
menuLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menuLinks.classList.remove('aberto');
        menuToggle.classList.remove('ativo');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});