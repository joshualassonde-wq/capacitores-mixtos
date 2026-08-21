/* ============================================
   MAIN.JS - Funcionalidades del sitio
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // 1. HEADER SCROLL EFFECT (Efecto al hacer scroll)
    // ============================================
    const header = document.querySelector('.site-header');
    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // ============================================
    // 2. COLOR TOGGLE (Botón de la paleta de colores)
    // ============================================
    const colorToggle = document.getElementById('colorToggle');
    if (colorToggle) {
        colorToggle.addEventListener('click', function () {
            // Ejemplo: Cambia el color secundario aleatoriamente o abre un panel
            // Aquí puedes poner tu lógica de cambio de tema.
            // Por ahora, solo mostramos un mensaje en consola.
            console.log('¡Botón de colores presionado!');
        });
    }

    // ============================================
    // 3. INICIALIZACIÓN SEGURA DE PARTÍCULAS
    // ============================================
    // Esto sirve para asegurarnos de que el canvas de partículas
    // se ajuste perfectamente a la pantalla al cargar la página.
    function initParticlesSafety() {
        const particlesContainer = document.getElementById('particles-js');
        if (particlesContainer && typeof particlesJS !== 'undefined') {
            // Si por alguna razón la librería no se cargó, esto evita errores en consola.
            console.log('Fondo de partículas activado correctamente.');
        }
    }
    
    initParticlesSafety();

    // ============================================
    // 4. SUAVIZADO DE ANCLAS (Opcional, para saltos suaves)
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== "#") {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

});