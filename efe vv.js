let form = document.getElementById('mi formulario');
let resultado = document.getElementById('resultado');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    let nombre = document.getElementById('nombre').value;
    let email = document.getElementById('email').value;
    let edad = document.getElementById('edad').value;
    let mensaje = document.getElementById('mensaje').value;
    let numeroTelefono = document.getElementById('telefono').value;
    let codigoPais = document.getElementById('codigoPais').value;
    

    
    

  

    if (nombre === "") {
        resultado.textContent = "Por favor, ingresa tu nombre.";
        resultado.style.color = "red";
        return;
    }

    if (email === "") {
        resultado.textContent = "correo invalido";
        resultado.style.color = "red";
        return;
    }

    if (edad === "") {
        resultado.textContent = "edad invalida";
        resultado.style.color = "red";
        return;
    }

    if (numeroTelefono === "") {
        resultado.textContent = "telefono invalido";
        resultado.style.color = "red";
        return;
    }

    
    alert("hola " + nombre + ", tu correo es " + email + " y tu edad es " + edad + ". *\nTu numero de telefono es: " + codigoPais + " " + numeroTelefono);
});
