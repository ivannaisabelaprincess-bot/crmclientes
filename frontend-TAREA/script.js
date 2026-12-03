// Consulta la API creada con Node.js y Express.
async function cargarClientes() {
    const lista = document.getElementById("listaClientes");
    const mensaje = document.getElementById("mensaje");
    const contador = document.getElementById("contador");

    lista.innerHTML = "";
    contador.textContent = "";
    mensaje.textContent = "Cargando clientes...";

    try {
        // La API y la página usan el mismo servidor (localhost:5000).
        const respuesta = await fetch("/clientes");

        if (!respuesta.ok) {
            throw new Error("Error HTTP: " + respuesta.status);
        }

        const clientes = await respuesta.json();

        if (!Array.isArray(clientes)) {
            throw new Error("La API no devolvió una lista de clientes.");
        }

        if (clientes.length === 0) {
            mensaje.textContent = "No hay clientes registrados.";
            return;
        }

        mensaje.textContent = "";
        contador.textContent = `Total de clientes: ${clientes.length}`;

        clientes.forEach(cliente => {
            const elemento = document.createElement("li");
            elemento.className = "cliente";

            const nombre = document.createElement("h2");
            nombre.textContent = `${cliente.nombre || ""} ${cliente.apellido || ""}`.trim() || "Sin nombre";
            elemento.appendChild(nombre);

            // Mostramos únicamente los datos solicitados.
            const datos = [
                ["Correo", cliente.email],
                ["Teléfono", cliente.telefono],
                ["Empresa", cliente.empresa]
            ];

            datos.forEach(([etiqueta, valor]) => {
                const parrafo = document.createElement("p");
                parrafo.textContent = `${etiqueta}: ${valor || "No registrado"}`;
                elemento.appendChild(parrafo);
            });

            lista.appendChild(elemento);
        });
    } catch (error) {
        mensaje.textContent = "No se pudieron cargar los clientes. Revisa MongoDB y el servidor Node.js.";
        console.error("Error al consultar la API:", error);
    }
}

// Al pulsar el botón, vuelve a consultar la base de datos.
document.getElementById("btnActualizar").addEventListener("click", cargarClientes);

// Carga inicial al abrir la página.
cargarClientes();
