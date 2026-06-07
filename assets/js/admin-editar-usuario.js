
document.addEventListener("DOMContentLoaded", function () {
    const sesion = protege_pagina([ROL_SUPERADMIN,ROL_VENDERDOR,ROL_LOGISTICO,ROL_MARKETING]);

    if (!sesion) return;

    const usuarios = get_usuarios();
    const indice_usuario = usuarios.findIndex(u => u.email === sesion.email);
    
    // los necesito antes
    const nombre    = document.getElementById('txt-nombre');
    const correo    = document.getElementById('txt-correo');
    const pass      = document.getElementById('txt-pass');
    const re_pass   = document.getElementById('txt-re-pass');
    const rol       = document.getElementById('cmb-rol');

    const btn_editar = document.getElementById('btn-editar');
    const btn_editar_pass = document.getElementById('btn-editar-pass');
    
    if(indice_usuario === -1) {
        // bloquear todo
        nombre.disabled     = true;
        correo.disabled     = true;
        pass.disabled       = true;
        re_pass.disabled    = true;
        rol.disabled        = true;
        btn_editar.disabled = true;
    }
    
    const usuario_logueado = usuarios[indice_usuario];
    nombre.value = usuario_logueado.name;
    correo.value = usuario_logueado.email;
    rol.value    = usuario_logueado.role;

    // se bloquea la opción de super admin
    const option_sa = document.querySelector('#cmb-rol option[value="super_admin"]');
    option_sa.disabled = false;
    if(usuario_logueado.role !== ROL_SUPERADMIN) {
        option_sa.disabled = true;
    }


    const form = document.querySelector('form#form-editar-usuario');
    const form_pass = document.querySelector('form#form-editar-pass');

    const regex_correo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const regex_pass   = /^(?=.*[A-Z])(?=.*\d).+$/


    // datos personales
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        ocultarAlertaErrores('form-editar-usuario');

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

        if(!rol.value) {
            is_valid = false;
            agregarClaseInvalida(rol)
            errores.push('Debe seleccionar un rol.')
        }

        // mostrar errores
        if (!is_valid) {
            mostrarAlertaErrores(errores, 'form-editar-usuario');
            e.preventDefault();
            return
        }


        errores = [];
        
        const correo_existe = usuarios.some((u, indice) =>
            u.email === correo.value &&
            indice !== indice_usuario
        );
        if(correo_existe) {
            errores.push('Correo ya registrado.');
            mostrarAlertaErrores(errores, 'form-editar-usuario');
            return;
        }
        
        usuarios[indice_usuario].name       = nombre.value;
        usuarios[indice_usuario].email      = correo.value;
        // usuarios[indice_usuario].password   = pass.value;
        usuarios[indice_usuario].role       = rol.value;

        set_usuarios(usuarios);
        set_sesion(usuarios[indice_usuario]);

        alert('Usuario editado correctamente!');

        set_menu();
        set_span_usuario();
    });


    // nueva contraseña
    form_pass.addEventListener('submit', (e) => {
        e.preventDefault();

        ocultarAlertaErrores('form-editar-pass');

        let is_valid = true;
        let errores = [];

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
            mostrarAlertaErrores(errores, 'form-editar-pass');
            e.preventDefault();
            return
        }


        errores = [];
        
        usuarios[indice_usuario].password   = pass.value;

        set_usuarios(usuarios);
        set_sesion(usuarios[indice_usuario]);

        alert('Contraseña actualizada correctamente!');

        form_pass.reset();

        limpiarClasesValidacion(pass);
        limpiarClasesValidacion(re_pass);

        ocultarAlertaErrores('form-editar-pass');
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
        } else {
            limpiarClasesValidacion(this);
        }
    });

});
