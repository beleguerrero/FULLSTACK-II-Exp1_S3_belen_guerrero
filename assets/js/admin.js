
const KEY_USERS     = 'rottenapple_users';
const KEY_SESSION   = 'rottenapple_session';

const USER_SUPERADMIN = {
    name:       'Administrador',
    email:      'admin@rottenapple.cl',
    password:   'Admin123*',
    role:       'super_admin'
}

const ROL_SUPERADMIN = 'super_admin';
const ROL_VENDERDOR = 'vendedor';
const ROL_LOGISTICO = 'logistico';
const ROL_MARKETING = 'marketing';

document.addEventListener("DOMContentLoaded", function () {
    init();
    set_menu();
    set_span_usuario();

    document.querySelector('.cerrar-sesion').addEventListener('click', function() {
        log_out();
    });
});

function init() {
    let usuarios = get_usuarios();

    const existe_superadmin = usuarios.some(usuario => usuario.email === USER_SUPERADMIN.email);

    if(!existe_superadmin) {
        usuarios.push(USER_SUPERADMIN);
        set_usuarios(usuarios);
    }    
}

// usuarios
function get_usuarios() {
    return JSON.parse(localStorage.getItem(KEY_USERS)) || [];
}

function set_usuarios(usuarios) {
    localStorage.setItem(KEY_USERS, JSON.stringify(usuarios));
}

// sesión
function get_sesion() {
    return JSON.parse(sessionStorage.getItem(KEY_SESSION));
}

function set_sesion(usuario) {
    const sesion = {
        logged_in: true,
        name:       usuario.name,
        // username:   usuario.username,
        email:      usuario.email,
        role:       usuario.role,
    }

    sessionStorage.setItem(KEY_SESSION, JSON.stringify(sesion));
}

function log_out() {
    sessionStorage.removeItem(KEY_SESSION);
    window.location.href = '/admin/login.html';
}

// 
function protege_pagina(roles) {
    const sesion = get_sesion();

    if (!sesion || !sesion.logged_in) {
        window.location.href = '/admin/login.html';
        return null;
    }

    if (roles && !roles.includes(sesion.role)) {
        window.location.href = '/admin/403.html';
        return null;
    }

    return sesion;
}

// 
function set_span_usuario() {
    const spans_usuario = document.querySelectorAll('span.span-usuario');
    let span_html = '';

    const sesion = get_sesion();

    if(sesion) {
        let rol_nombre = '';
        if(sesion.role === 'super_admin') {rol_nombre = 'Super Admin'};
        if(sesion.role === 'vendedor') {rol_nombre = 'Vendedor'};
        if(sesion.role === 'logistico') {rol_nombre = 'Logístico'};
        if(sesion.role === 'marketing') {rol_nombre = 'Marketing'};

        span_html = `${sesion.name} - <small>${rol_nombre}</small>`;
    }

    spans_usuario.forEach(span => {
        span.innerHTML = span_html;
    });
}

// menú
function set_menu() {
    const menu = document.getElementById('menu-navegacion');

    if(!menu) return;

    const sesion = get_sesion();

    let menu_rol = get_menu_por_rol(sesion.role);
    // let menu_rol = get_menu_por_rol(ROL_VENDERDOR);

    menu_html = '';
    menu_rol.forEach(menu => {
        menu_html += '<li class="nav-item">';
        if(menu.children.length === 0) {
            menu_html += `
            <a class="nav-link d-flex align-items-center gap-2" href="${menu.link}">
                <i class="${menu.icon}"></i>
                ${menu.name}
            </a>
            `;
        } else {
            menu_html += `
            <h6 class="sidebar-heading d-flex justify-content-between align-items-center px-3 mt-4 mb-1 text-body-secondary text-uppercase">
                <span>${menu.name}</span>
                <a class="link-secondary" href="#" aria-label="Add a new report">
                    <i class="${menu.icon}"></i>
                </a>
            </h6>
            <ul class="nav flex-column mb-auto">
            `;
            menu.children.forEach(hijo => {
                menu_html += `
                <li class="nav-item">
                    <a class="nav-link d-flex align-items-center gap-2" href="${hijo.link}">
                        <i class="${hijo.icon}"></i>
                        ${hijo.name}
                    </a>
                </li>
                `;
            })
            menu_html += '</ul>';
        }
        menu_html += '</li>';
    });

    menu.innerHTML = menu_html;
}

function get_menu_por_rol(rol) {
    const lista_menu = [
        {
            name: 'Inicio',
            icon: 'bi bi-house-fill',
            order: 1,
            link: '/admin/dashboard.html',
            roles: [],
            children: []
        },
        {
            name: 'Pedidos',
            icon: 'bi bi-file-earmark',
            order: 2,
            link: '#',
            roles: [ROL_SUPERADMIN,ROL_VENDERDOR,ROL_LOGISTICO],
            children: []
        },
        {
            name: 'Productos',
            icon: 'bi bi-cart',
            order: 3,
            link: '#',
            roles: [ROL_SUPERADMIN,ROL_VENDERDOR,ROL_MARKETING],
            children: []
        },
        {
            name: 'Clientes',
            icon: 'bi bi-people',
            order: 4,
            link: '#',
            roles: [ROL_SUPERADMIN,ROL_VENDERDOR,ROL_LOGISTICO],
            children: []
        },
        {
            name: 'Reportes',
            icon: 'bi bi-graph-up',
            order: 5,
            link: '#',
            roles: [ROL_SUPERADMIN,ROL_MARKETING],
            children: []
        },
        {
            name: 'Integraciones',
            icon: 'bi bi-puzzle',
            order: 6,
            link: '#',
            roles: [ROL_SUPERADMIN],
            children: []
        },
        {
            name: 'Menú Prueba',
            icon: '',
            order: 7,
            link: '#',
            roles: [],
            children: [
                {
                    name: 'Item 1',
                    icon: 'bi bi-file-earmark-text',
                    order: 1,
                    link: '#',
                    roles: [ROL_SUPERADMIN,ROL_VENDERDOR],
                },
                {
                    name: 'Item 2',
                    icon: 'bi bi-file-earmark-text',
                    order: 2,
                    link: '#',
                    roles: [ROL_SUPERADMIN,ROL_VENDERDOR],
                },
                {
                    name: 'Item 3',
                    icon: 'bi bi-file-earmark-text',
                    order: 3,
                    link: '#',
                    roles: [ROL_SUPERADMIN,ROL_LOGISTICO],
                },
                {
                    name: 'Item 4',
                    icon: 'bi bi-file-earmark-text',
                    order: 4,
                    link: '#',
                    roles: [ROL_SUPERADMIN,ROL_LOGISTICO,ROL_MARKETING],
                }
            ]
        }
    ]

    return lista_menu.map(item => {
        const children = (item.children || [])
        .filter(child =>
            child.roles.length === 0 ||
            child.roles.includes(rol))
        .sort((a, b) => a.order - b.order);

        const tieneAcceso = item.roles.length === 0 || item.roles.includes(rol);

        if (!tieneAcceso && children.length === 0) {
            return null;
        }

        return {
            ...item,
            children
        };
    })
    .filter(item => item !== null)
    .sort((a, b) => a.order - b.order);
}



