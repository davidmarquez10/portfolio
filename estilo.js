(function () {
    var CLARO = "estilos/styles.css";
    var OSCURO = "estilos/oscuro.css";
    var enlace = document.getElementById("tema");

    // Recuperar el tema guardado (si el navegador lo permite)
    var guardado = "claro";
    try {
        guardado = localStorage.getItem("tema") || "claro";
    } catch (e) {}

    // Aplicar el tema nada más cargar para evitar parpadeos
    enlace.setAttribute("href", guardado === "oscuro" ? OSCURO : CLARO);

    function actualizarBoton(tema) {
        var boton = document.getElementById("boton-tema");
        if (boton) {
            boton.textContent = tema === "oscuro" ? "Modo claro" : "Modo oscuro";
        }
    }

    document.addEventListener("DOMContentLoaded", function () {
        var boton = document.getElementById("boton-tema");
        actualizarBoton(guardado);

        boton.addEventListener("click", function () {
            var actual = enlace.getAttribute("href") === OSCURO ? "oscuro" : "claro";
            var nuevo = actual === "oscuro" ? "claro" : "oscuro";

            enlace.setAttribute("href", nuevo === "oscuro" ? OSCURO : CLARO);
            actualizarBoton(nuevo);

            try {
                localStorage.setItem("tema", nuevo);
            } catch (e) {}
        });
    });
})();
