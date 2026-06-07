

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector('form#form-recuperar');
    
    const correo    = document.getElementById('txt-correo');
    const pass      = document.getElementById('txt-pass');
    const re_pass   = document.getElementById('txt-re-pass');
    
    const regex_correo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const regex_pass   = /^(?=.*[A-Z])(?=.*\d).+$/
    
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
    
        ocultarAlertaErrores();
    
        let is_valid = true;
        let errores = [];
    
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
        
        // mostrar errores
        if (!is_valid) {
            mostrarAlertaErrores(errores);
            e.preventDefault();
            return
        }


        errores = [];
        
        const usuarios = get_usuarios();

        const indice_usuario = usuarios.findIndex(u => u.email === correo.value);

        if(indice_usuario === -1) {
            errores.push('El correo ingresado no está registrado.');
            mostrarAlertaErrores(errores);
            return;
        }

        usuarios[indice_usuario].password = pass.value;

        set_usuarios(usuarios);

        alert('Contraseña actualizada correctamente.');

        window.location.href = '/admin/login.html';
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
});
