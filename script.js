document.getElementById('miFormulario').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    
    const errorNombre = document.getElementById('errorNombre');
    const errorCorreo = document.getElementById('errorCorreo');

    let formularioValido = true;

    if (nombre === "") {
        errorNombre.style.display = "block";
        formularioValido = false;
    } else {
        errorNombre.style.display = "none";
    }

    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo)) {
        errorCorreo.style.display = "block";
        formularioValido = false;
    } else {
        errorCorreo.style.display = "none";
    }

    if (formularioValido) {
        alert('Formulario procesado con exito!');
        this.reset(); 
    }
});
