document.addEventListener('DOMContentLoaded', () => {
    const enviarBtn = document.getElementById('enviarBtn');
    const nombreInput = document.getElementById('nombreInput');
    const popup = document.getElementById('popup');
    const closeBtn = document.getElementById('closeBtn');
    const mensajePopup = document.getElementById('mensajePopup');

    enviarBtn.addEventListener('click', () => {
        const nombre = nombreInput.value.trim();
        
        if (nombre !== '') {
            mensajePopup.textContent = `¡Feliz amor y amistad, ${nombre}!`;
            popup.style.display = 'flex';
        } else {
            alert('Por favor, ingresa tu nombre.');
        }
    });

    closeBtn.addEventListener('click', () => {
        popup.style.display = 'none';
        nombreInput.value = ''; // Limpiar el input para el próximo uso
    });

    // Opcional: Cerrar el pop-up al hacer clic fuera del contenido
    window.addEventListener('click', (event) => {
        if (event.target === popup) {
            popup.style.display = 'none';
            nombreInput.value = '';
        }
    });
});