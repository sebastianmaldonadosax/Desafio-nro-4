document.addEventListener("DOMContentLoaded", () => {

    console.log(document.title);

    const integrantes = document.querySelectorAll(".integrante");

    function obtenerValores(nodos) {
        return Array.from(nodos)
            .map(n => n.textContent.trim())
            .filter(v => v !== "");
    }

    function construirNombre(nombres, apellidos) {
        const nombresStr = nombres.join(" ");
        const apellidosStr = apellidos.map(a => a.toUpperCase()).join(" ");
        return `${nombresStr} ${apellidosStr}`.trim();
    }

    const datos = Array.from(integrantes).map(dl => ({
        nombres: obtenerValores(dl.querySelectorAll(".nombre")),
        apellidos: obtenerValores(dl.querySelectorAll(".apellido")),
        dl
    }));
    const salida = datos.map((d, i) =>
        `Integrante ${i + 1}: "${construirNombre(d.nombres, d.apellidos)}"`
    );

    console.log(`-----\n${salida.join("\n")}\n-----`);

    function compararCampos(campo, texto) {
        const todos = datos.map(d => d[campo]);
        const coincidencias = new Set();

        for (let i = 0; i < todos.length; i++) {
            for (let j = i + 1; j < todos.length; j++) {
                todos[i].forEach(v => {
                    if (todos[j].includes(v)) coincidencias.add(v);
                });
            }
        }

        if (coincidencias.size > 0) {
            console.log(`Hubo coincidencias en ${texto}`);

            const color = prompt(`Hubo coincidencias en ${texto}. Ingrese un color:`);

            datos.forEach(d => {
                d.dl.querySelectorAll(`.${campo.slice(0, -1)}`).forEach(el => {
                    if (coincidencias.has(el.textContent.trim())) {
                        el.style.color = color;
                        el.style.fontWeight = "bold";
                    }
                });
            });
        } else {
            console.log(`No hubo coincidencias en ${texto}`);
        }
    }

    compararCampos("nombres", "los nombres");

    if (confirm("¿Desea comparar los apellidos?")) {
        compararCampos("apellidos", "los apellidos");
    }
});