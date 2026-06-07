
const form = document.querySelector('form#form-registro');

const nombre            = document.getElementById('txt-nombre');
const usuario           = document.getElementById('txt-usuario');
const correo            = document.getElementById('txt-correo');
const pass              = document.getElementById('txt-pass');
const re_pass           = document.getElementById('txt-re-pass');
const fecha_nacimiento  = document.getElementById('txt-fecha-nacimiento');
const direccion         = document.getElementById('txt-direccion');

const regex_correo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const regex_pass   = /^(?=.*[A-Z])(?=.*\d).+$/


form.addEventListener('submit', (e) => {
    e.preventDefault();

    ocultarAlertaErrores();

    let is_valid = true;
    let errores = [];

    if(!nombre.value) {
        is_valid = false;
        agregarClaseInvalida(nombre)
        errores.push('Debe ingresar nombre.');
    }

    if(nombre.value && !validarMinString(nombre.value, 3)) {
        is_valid = false;
        agregarClaseInvalida(nombre)
        errores.push('El nombre debe ser mínimo de 3 caracteres.');
    }

    if(!usuario.value) {
        is_valid = false;
        agregarClaseInvalida(usuario)
        errores.push('Debe ingresar nombre de usuario.');
    }

    if(usuario.value && !validarMinString(usuario.value, 3)) {
        is_valid = false;
        agregarClaseInvalida(usuario)
        errores.push('El nombre de usuario debe ser mínimo 3 caracteres.');
    }

    if(!correo.value) {
        is_valid = false;
        agregarClaseInvalida(correo)
        errores.push('Debe ingresar correo.');
    }

    if(correo.value && !regex_correo.test(correo.value)) {
        is_valid = false;
        agregarClaseInvalida(correo)
        errores.push('Correo inválido.');
    }

    if(!pass.value) {
        is_valid = false;
        agregarClaseInvalida(pass)
        errores.push('Debe ingresar contraseña.');
    }

    if(pass.value && (!validarMinString(pass.value, 6) || !validarMaxString(pass.value, 18) || !regex_pass.test(pass.value))) {
        is_valid = false;
        agregarClaseInvalida(pass)
        errores.push('La contraseña debe ser entre 6 a 18 caracteres, contener al menos un número y al menos una letra en mayúscula');
    }

    if(!re_pass.value) {
        is_valid = false;
        agregarClaseInvalida(re_pass)
        errores.push('Debe ingresar repetir contraseña.');
    }

    if(re_pass.value && re_pass.value !== pass.value) {
        is_valid = false;
        agregarClaseInvalida(re_pass)
        errores.push('Las contraseñas deden ser iguales.')
    }

    if(!fecha_nacimiento.value) {
        is_valid = false;
        agregarClaseInvalida(fecha_nacimiento);
        errores.push('Debe ingresar fecha de nacimiento');
    }

    if(fecha_nacimiento.value && getAniosFecha(fecha_nacimiento.value) < 13) {
        is_valid = false;
        agregarClaseInvalida(fecha_nacimiento);
        errores.push('No puede tener menos de 13 años.');
    }

    
    if (!is_valid) {
        mostrarAlertaErrores(errores);
        e.preventDefault();
        return
    }
    
    alert('Registrado!')
});

document.getElementById('limpiar-form').addEventListener('click', function() {
    limpiarFormulario();
});

function limpiarFormulario() {
    form.reset();

    limpiarClasesValidacion(nombre);
    limpiarClasesValidacion(usuario);
    limpiarClasesValidacion(correo)
    limpiarClasesValidacion(pass);
    limpiarClasesValidacion(re_pass);
    limpiarClasesValidacion(fecha_nacimiento);

    ocultarAlertaErrores();
}

nombre.addEventListener('input', function() {
    if(!validarMinString(this.value, 3)) {
        agregarClaseInvalida(this);
    } else {
        limpiarClasesValidacion(this);
    }
});

usuario.addEventListener('input', function() {
    if(!validarMinString(this.value, 3)) {
        agregarClaseInvalida(this);
    } else {
        limpiarClasesValidacion(this);
    }
});

correo.addEventListener('input', function() {
    if(!regex_correo.test(this.value)) {
        agregarClaseInvalida(this);
    } else {
        limpiarClasesValidacion(this);
    }
});

pass.addEventListener('input', function() {
    if(!validarMinString(this.value, 6)) {
        agregarClaseInvalida(this);
    } else {
        if(!validarMaxString(this.value, 18)) {
            agregarClaseInvalida(this);
        } else {
            if(!regex_pass.test(this.value)) {
                agregarClaseInvalida(this);
            } else {
                limpiarClasesValidacion(this);
            }
        }
    }
});

re_pass.addEventListener('input', function() {
    const pass = document.getElementById('txt-pass');

    if(pass.value !== this.value) {
        agregarClaseInvalida(this);
    } else {
        limpiarClasesValidacion(this);
    }
});

fecha_nacimiento.addEventListener('input', function () {
    if(getAniosFecha(fecha_nacimiento.value) < 13) {
        agregarClaseInvalida(this);
    } else {
        limpiarClasesValidacion(this);
    }
});
