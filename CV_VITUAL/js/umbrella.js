document.addEventListener('DOMContentLoaded', function() {
    const umbrella = document.querySelector('.umbrella');
    const person = document.querySelector('.person');
    const puddle = document.querySelector('.puddle');
    
    // Función para hacer que la sombrilla reaccione a la lluvia cercana
    function reactToRain() {
        const angle = Math.random() * 6 - 3; // Ángulo aleatorio entre -3 y 3 grados
        umbrella.style.transform = `translateX(-50%) rotate(${angle}deg)`;
    }

    // Reaccionar a intervalos aleatorios
    setInterval(reactToRain, 2000);

    // Hacer que la persona se mueva ligeramente
    let direction = 1;
    let position = 0;

    function movePerson() {
        position += 0.2 * direction;
        
        if (position > 5 || position < -5) {
            direction *= -1;
        }
        
        person.style.transform = `translateX(calc(-50% + ${position}px))`;
    }

    // Animar la persona
    setInterval(movePerson, 50);

    // Efecto de salpicadura cuando las gotas golpean el paraguas
    function createSplash() {
        const splash = document.createElement('div');
        splash.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            pointer-events: none;
            z-index: 1001;
        `;

        // Posición aleatoria en la sombrilla
        const left = 30 + Math.random() * 60; // Entre 30% y 90% del ancho
        splash.style.left = left + '%';
        splash.style.bottom = '60px';

        document.querySelector('.umbrella-person').appendChild(splash);

        // Animación de la salpicadura
        let angle = -90 + Math.random() * 180; // Ángulo aleatorio para la dirección
        let speed = 2 + Math.random() * 2;
        let opacity = 1;
        let y = 0;

        function animateSplash() {
            y -= speed;
            opacity -= 0.1;
            speed *= 0.95;

            splash.style.transform = `translate(${Math.cos(angle * Math.PI / 180) * y}px, ${Math.sin(angle * Math.PI / 180) * y}px)`;
            splash.style.opacity = opacity;

            if (opacity > 0) {
                requestAnimationFrame(animateSplash);
            } else {
                splash.remove();
            }
        }

        requestAnimationFrame(animateSplash);
    }

    // Crear salpicaduras periódicamente
    setInterval(createSplash, 300);
});
