document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. Lógica del Menú de Navegación Móvil (Hamburguesa) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.getElementById('main-nav-links');

    if (menuToggle && mainNav) {
        // Muestra u oculta el menú al hacer clic en el ícono de hamburguesa
        menuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
        });

        // Ocultar el menú al hacer clic en un enlace (importante en móvil)
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (mainNav.classList.contains('active')) {
                    mainNav.classList.remove('active');
                }
            });
        });
    }

    // --- 2. Lógica para la Funcionalidad de Pestañas en "Áreas de Estudio" ---
    const tabButtons = document.querySelectorAll('.tab-button');
    const allAreaContents = document.querySelectorAll('.area-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Obtener el área de destino desde el atributo data-area
            const targetArea = this.getAttribute('data-area');
            const targetContentId = 'content-' + targetArea;

            // a) Desactivar todos los botones
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // b) Activar el botón clicado
            this.classList.add('active');

            // c) Mostrar el contenido correspondiente y ocultar los demás
            allAreaContents.forEach(content => {
                if (content.id === targetContentId) {
                    // Mostrar el contenido objetivo (con animación CSS 'fadeIn')
                    content.style.display = 'block';
                    content.style.animation = 'fadeIn 0.8s ease-out forwards';
                } else {
                    // Ocultar los otros contenidos
                    content.style.display = 'none';
                    content.style.animation = 'none';
                }
            });
        });
    });

    // Asegurar que solo el contenido 'ia' esté visible al inicio
    const initialActiveTab = document.querySelector('.tab-button.active');
    if (initialActiveTab) {
        const initialTarget = initialActiveTab.getAttribute('data-area');
        const initialContentId = 'content-' + initialTarget;
        
        allAreaContents.forEach(content => {
            if (content.id !== initialContentId) {
                content.style.display = 'none';
            }
        });
    }
});