let contactos = JSON.parse(localStorage.getItem('contactos')) || [];

let formulario = document.getElementById('mi formulario');
let listacontactos = document.getElementById('lista-contactos');

function renderizarContactos() {
    listacontactos.innerHTML = '';
    contactos.forEach(function(contacto, index) {
        let tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta-contacto');
        tarjeta.innerHTML = `
            <h3>${contacto.nombre}</h3>
            <p><strong>Email:</strong> ${contacto.email}</p>
            <p><strong>Edad:</strong> ${contacto.edad}</p>
            <p><strong>Teléfono:</strong> ${contacto.codigoPais} ${contacto.numeroTelefono}</p>
            <span etiqueta categoria= "${contacto.categoria}"></span>
            <button class="eliminar" data-index="${index}">Eliminar</button>
        `;
        listacontactos.appendChild(tarjeta);
    });


}
