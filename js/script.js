// Funcionalidad 1: Evento con botón y manipulación del DOM
const btnSaludo = document.getElementById('btnSaludo');

btnSaludo.addEventListener('click', () => {
    // Cambia el texto del propio botón al interactuar
    btnSaludo.textContent = "¡El barista está preparando tu café! ☕";
    btnSaludo.classList.replace('btn-primary', 'btn-success');
    
    // Alerta en pantalla
    alert("¡Hola! Gracias por visitarnos hoy en Café Coffeetime. ¿Qué te gustaría ordenar?");
});


// Funcionalidad 2: Validación básica de formulario de contacto
const formContacto = document.getElementById('formContacto');
const statusForm = document.getElementById('statusForm');

formContacto.addEventListener('submit', function(event) {
    event.preventDefault(); // Detiene el envío automático para validar
    
    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    
    // Validación: verificar que ningún campo esté vacío
    if (nombre === "" || correo === "" || mensaje === "") {
        statusForm.textContent = "❌ Por favor, rellena todos los campos obligatorios.";
        statusForm.style.color = "red";
    } else {
        // Manipulación del DOM para mostrar mensaje de éxito
        statusForm.textContent = `¡Gracias ${nombre}! Tu mensaje ha sido enviado con éxito.`;
        statusForm.style.color = "green";
        
        // Limpiar el formulario
        formContacto.reset();
    }
});