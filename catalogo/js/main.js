import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

document.addEventListener('DOMContentLoaded', () => {
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    if (nomePerfil || imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link');
        const profileIcon = document.querySelector('.profile-icon');

        if (kidsLink && nomePerfil) kidsLink.textContent = nomePerfil;

        if (profileIcon && imagemPerfil) {
            // Garante caminho válido a partir de catalogo/catalogo.html
            const isExternal = imagemPerfil.startsWith('http://') || imagemPerfil.startsWith('https://');
            const resolvedImage = isExternal ? imagemPerfil : ('../' + imagemPerfil.replace(/^\/+/, ''));
            profileIcon.src = resolvedImage;
        }
    }

    const container = document.getElementById('main-content');
    
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category);
            container.appendChild(carousel);
        });
    }
});
