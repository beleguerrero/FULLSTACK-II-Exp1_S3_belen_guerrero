
function validarString(cadena) {
    if(!cadena) return false;

    if(cadena === '') return false;

    if (typeof cadena !== "string") return false;

    return true;
}

function validarMinString(cadena, largo) {
    if(!validarString(cadena)) return false;

    if(!validarInt(largo)) return false;

    if(cadena.length < largo) return false;

    return true;
}

function validarMaxString(cadena, largo) {
    if(!validarString(cadena)) return false;

    if(!validarInt(largo)) return false;

    if(cadena.length > largo) return false;

    return true;
}

function validarInt(num) {
    if(!num) return false;

    return Number.isInteger(num);
}

function getAniosFecha(fecha) {
    // const fecha_nacimiento = document.getElementById('fechaNacimiento').value;
    let edad = 0;

    const nacimiento = new Date(fecha);
    const hoy = new Date();

    edad = hoy.getFullYear() - nacimiento.getFullYear();

    const mes = hoy.getMonth() - nacimiento.getMonth();

    if(mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad--;
    }

    return edad;
}

function agregarClaseInvalida(input) {
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
}

function agregarClaseValida(input) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
}

function limpiarClasesValidacion(input) {
    input.classList.remove('is-invalid');
    input.classList.remove('is-valid');
}

function mostrarAlertaErrores(errores, id_form=null) {
    let selector_alert = ".alert-danger.alerta-form";
    if(id_form) {
        selector_alert = `#${id_form} ${selector_alert}`;
    }
    const div_alerta = document.querySelector(selector_alert);


    const alerta_contenido = div_alerta.querySelector('.alerta-contenido');
    alerta_contenido.innerHTML = '';

    let alerta_contenido_html = '';
    alerta_contenido_html += `
        <p>¡Atención!</p>
        <ul>
    `;

    errores.forEach(err => {
        alerta_contenido_html += `<li>${err}</li>`;        
    });

    alerta_contenido_html += '</ul>';

    alerta_contenido.innerHTML = alerta_contenido_html;

    div_alerta.classList.remove('d-none');
    div_alerta.classList.add('show');
}
    
function ocultarAlertaErrores(id_form=null) {
    let selector_alert = ".alert-danger.alerta-form";
    if(id_form) {
        selector_alert = `#${id_form} ${selector_alert}`;
    }
    const div_alerta = document.querySelector(selector_alert);

    const alerta_contenido = div_alerta.querySelector('.alerta-contenido');
    alerta_contenido.innerHTML = '';

    div_alerta.classList.add('d-none');
    div_alerta.classList.remove('show');
}
