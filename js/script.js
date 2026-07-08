function toggleMenu() {
	const menu = document.getElementById('navegacion');
	menu.classList.toggle('show');
	const menuButton = document.getElementById('menu-toggle');
	menuButton.textContent = menu.classList.contains('show') ? 'X Cerrar' : '☰ Menú';
}

function sendForm(event) {
	const name = event.target.nombre.value;
	const confirmationMsg = `¡Gracias por tu mensaje, ${name}! Nos pondremos en contacto contigo pronto.`;
	document.getElementById('confirmacion').textContent = confirmationMsg;
	event.preventDefault(); // Evita que el formulario se envíe de la manera tradicional
}