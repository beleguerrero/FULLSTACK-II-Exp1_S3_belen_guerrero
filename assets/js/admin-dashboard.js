
document.addEventListener("DOMContentLoaded", function () {

    const sesion = protege_pagina([ROL_SUPERADMIN,ROL_VENDERDOR,ROL_LOGISTICO,ROL_MARKETING]);

    if (!sesion) return;

});
