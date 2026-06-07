

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector('form#form-login');
    
    const correo    = document.getElementById('txt-correo');
    const pass      = document.getElementById('txt-pass');
    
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
    
        if(!pass.value) {
            is_valid = false;
            agregarClaseInvalida(pass)
            errores.push('Debe ingresar contraseña.');
        }

        // mostrar errores
        if (!is_valid) {
            mostrarAlertaErrores(errores);
            e.preventDefault();
            return
        }


        errores = [];
        
        const usuarios = get_usuarios();

        const usuario_encontrado = usuarios.find(
            u => u.email === correo.value && u.password === pass.value
        );

        if(!usuario_encontrado) {
            errores.push('Correo o contraseña incorrectos.');
            mostrarAlertaErrores(errores);
            return;
        }

        set_sesion(usuario_encontrado);

        window.location.href = '/admin/dashboard.html';

    });
});
