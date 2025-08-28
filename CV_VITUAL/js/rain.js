document.addEventListener('DOMContentLoaded', function() {
    const rainContainer = document.getElementById('rain-container');
    const raindropsCount = 200; // Aumentamos el número de gotas

    function createRaindrop() {
        const raindrop = document.createElement('div');
        
        // Determinar el tipo de gota (pesada, normal o ligera)
        const randomType = Math.random();
        if (randomType < 0.3) {
            raindrop.className = 'raindrop heavy';
        } else if (randomType > 0.7) {
            raindrop.className = 'raindrop light';
        } else {
            raindrop.className = 'raindrop';
        }
        
        // Posición horizontal aleatoria con mejor distribución
        raindrop.style.left = Math.random() * 100 + '%';
        
        // Velocidad variable basada en el tipo de gota
        let duration;
        if (raindrop.classList.contains('heavy')) {
            duration = 0.5 + Math.random() * 0.4; // Gotas pesadas caen más rápido
        } else if (raindrop.classList.contains('light')) {
            duration = 1.2 + Math.random() * 0.6; // Gotas ligeras caen más lento
        } else {
            duration = 0.8 + Math.random() * 0.5; // Gotas normales
        }
        
        raindrop.style.animationDuration = duration + 's';
        
        // Retraso aleatorio más natural
        raindrop.style.animationDelay = Math.random() * 3 + 's';
        
        // Posición Z aleatoria para dar sensación de profundidad
        const zIndex = Math.floor(Math.random() * 20 - 10);
        raindrop.style.zIndex = zIndex;
        
        // Ajustar opacidad basada en la profundidad
        const opacity = Math.max(0.2, Math.min(1, (zIndex + 10) / 20));
        raindrop.style.opacity = opacity;
        
        rainContainer.appendChild(raindrop);

        // Sistema de reciclaje de gotas
        setTimeout(() => {
            if (rainContainer.contains(raindrop)) {
                rainContainer.removeChild(raindrop);
            }
            createRaindrop();
        }, (duration + 3) * 1000);
    }

    // Crear gotas iniciales de manera escalonada
    for (let i = 0; i < raindropsCount; i++) {
        setTimeout(() => {
            createRaindrop();
        }, (Math.random() * 3000)); // Distribución inicial más natural
    }

    // Ajustar intensidad de la lluvia según el scroll
    let lastScrollTop = 0;
    window.addEventListener('scroll', () => {
        const st = window.pageYOffset || document.documentElement.scrollTop;
        const scrollSpeed = Math.abs(st - lastScrollTop);
        
        if (scrollSpeed > 50) {
            // Crear gotas adicionales al hacer scroll rápido
            for (let i = 0; i < 5; i++) {
                createRaindrop();
            }
        }
        lastScrollTop = st;
    });
});
