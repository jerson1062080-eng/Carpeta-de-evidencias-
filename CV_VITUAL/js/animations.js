document.addEventListener('DOMContentLoaded', () => {
    // Configuración del observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    // Crear el observer
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Aplicar animaciones a elementos específicos
    const header = document.querySelector('header');
    const headerImg = document.querySelector('header img');
    const headerContent = document.querySelector('header div');
    
    // Animar header
    headerImg.classList.add('animate-zoomIn');
    headerContent.classList.add('animate-fadeInRight');
    observer.observe(headerImg);
    observer.observe(headerContent);

    // Animar sección aside (columna izquierda)
    const asideElements = document.querySelectorAll('aside h2, aside ul');
    asideElements.forEach((element, index) => {
        element.classList.add('animate-fadeInLeft');
        element.style.animationDelay = `${index * 0.2}s`;
        observer.observe(element);
    });

    // Animar sección principal
    const sectionElements = document.querySelectorAll('section h2, section p:not(.periodo)');
    sectionElements.forEach((element, index) => {
        element.classList.add('animate-fadeInRight');
        element.style.animationDelay = `${index * 0.2}s`;
        observer.observe(element);
    });

    // Animar items de la timeline
    const items = document.querySelectorAll('.item');
    items.forEach((item, index) => {
        item.classList.add('animate-fadeInUp');
        item.style.animationDelay = `${index * 0.3}s`;
        observer.observe(item);
    });

    // Animar footer
    const footer = document.querySelector('footer');
    footer.classList.add('animate-fadeInUp');
    observer.observe(footer);
});
