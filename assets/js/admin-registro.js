
document.addEventListener("DOMContentLoaded", function () {
    const sesion = protege_pagina([ROL_SUPERADMIN]);

    if (!sesion) return;

    
    const form = document.querySelector('form#form-registro');

    const nombre    = document.getElementById('txt-nombre');
    const correo    = document.getElementById('txt-correo');
    const pass      = document.getElementById('txt-pass');
    const re_pass   = document.getElementById('txt-re-pass');
    const rol       = document.getElementById('cmb-rol');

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

        if(!rol.value) {
            is_valid = false;
            agregarClaseInvalida(rol)
            errores.push('Debe seleccionar un rol.')
        }

        // mostrar errores
        if (!is_valid) {
            mostrarAlertaErrores(errores);
            e.preventDefault();
            return
        }


        errores = [];
        
        const usuarios = get_usuarios();

        const correo_existe = usuarios.some(u => u.email === correo.value);
        if(correo_existe) {
            errores.push('Correo ya registrado.');
            mostrarAlertaErrores(errores);
            return;
        }

        const nuevo_usuario = {
            name:       nombre.value,
            email:      correo.value,
            password:   pass.value,
            role:       rol.value
        };

        usuarios.push(nuevo_usuario);
        set_usuarios(usuarios);

        alert('Nuevo empleado registrado!');

    });


    nombre.addEventListener('input', function() {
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

    rol.addEventListener('input', function() {
        if(!this.value) {
            agregarClaseInvalida(this);
        }
        else {
            limpiarClasesValidacion(this);
        }
    });

});
