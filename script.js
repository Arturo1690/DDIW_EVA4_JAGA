document.addEventListener("DOMContentLoaded", () => {
    const juegos2008 = [
        { nombre: "Metal Gear Solid 4: Guns of the Patriots", genero: "Acción / Sigilo", calif: "9.6" },
        { nombre: "Persona 4", genero: "RPG / JRPG", calif: "9.1" },
        { nombre: "Fallout 3", genero: "RPG / Acción", calif: "9.0" },
        { nombre: "Grand Theft Auto IV", genero: "Acción / Mundo abierto", calif: "8.8" },
        { nombre: "Dead Space", genero: "Survival Horror / Acción", calif: "8.8" },
        { nombre: "Gears of War 2", genero: "Shooter en tercera persona", calif: "8.7" },
        { nombre: "Super Smash Bros Brawl", genero: "Lucha", calif: "8.6" },
        { nombre: "Pokemon Edición Platino", genero: "RPG / JRPG", calif: "8.5" }
    ];

    // 1. Filtrar tarjetas por género
    const botonesFiltro = document.querySelectorAll(".filtro-genero");
    const itemsJuego = document.querySelectorAll(".game-item");
    const contadorVisibles = document.getElementById("contador-visibles");

    botonesFiltro.forEach((btn) => {
        btn.addEventListener("click", () => {
            botonesFiltro.forEach((b) => {
                b.classList.remove("btn-primary", "active");
                b.classList.add("btn-outline-primary");
            });
            btn.classList.remove("btn-outline-primary");
            btn.classList.add("btn-primary", "active");

            const generoElegido = btn.dataset.genero;
            let visibles = 0;

            itemsJuego.forEach((item) => {
                const coincide = generoElegido === "todos" || item.dataset.genero === generoElegido;
                item.classList.toggle("d-none", !coincide);
                if (coincide) visibles++;
            });

            if (contadorVisibles) {
                contadorVisibles.textContent = `Mostrando ${visibles} título${visibles === 1 ? "" : "s"}`;
            }
        });
    });

    // 2. Contador total de likes y botón para reiniciar likes
    const totalLikesBadge = document.getElementById("total-likes-badge");
    const botonesLike = document.querySelectorAll(".like-btn");
    const btnResetLikes = document.getElementById("btn-reset-likes");
    let totalLikes = 0;

    botonesLike.forEach((btn) => {
        btn.addEventListener("click", () => {
            const spanCount = btn.querySelector(".like-count");
            const actual = parseInt(spanCount.textContent, 10) || 0;
            spanCount.textContent = actual + 1;
            totalLikes++;
            if (totalLikesBadge) totalLikesBadge.textContent = totalLikes;
        });
    });

    if (btnResetLikes) {
        btnResetLikes.addEventListener("click", () => {
            botonesLike.forEach((btn) => {
                btn.querySelector(".like-count").textContent = "0";
            });
            totalLikes = 0;
            if (totalLikesBadge) totalLikesBadge.textContent = "0";
        });
    }

    // 3. Ordenar tabla de calificaciones (descendente / ascendente)
    const btnOrdenar = document.getElementById("btn-ordenar-calif");
    const tbodyTabla = document.querySelector("#tabla-juegos-2008 tbody");
    const alertaOrden = document.getElementById("alerta-orden");
    let descendente = true;

    if (btnOrdenar && tbodyTabla) {
        btnOrdenar.addEventListener("click", () => {
            const filas = Array.from(tbodyTabla.querySelectorAll("tr"));
            filas.sort((a, b) => {
                const calA = parseFloat(a.dataset.calif);
                const calB = parseFloat(b.dataset.calif);
                return descendente ? calB - calA : calA - calB;
            });

            filas.forEach((fila) => tbodyTabla.appendChild(fila));

            if (alertaOrden) {
                const topFila = filas[0].querySelector("td").textContent;
                const topCalif = filas[0].dataset.calif;
                alertaOrden.classList.remove("d-none");
                alertaOrden.textContent = descendente
                    ? `Ordenado de mayor a menor. Primero en la lista: ${topFila} (${topCalif}).`
                    : `Ordenado de menor a mayor. Primero en la lista: ${topFila} (${topCalif}).`;
            }

            descendente = !descendente;
            btnOrdenar.textContent = descendente
                ? "Ordenar calificación (Mayor a menor)"
                : "Ordenar calificación (Menor a mayor)";
        });
    }

    // 4. Modal de juego aleatorio del 2008
    const btnJuegoAzar = document.getElementById("btn-juego-azar");
    const btnOtroAzar = document.getElementById("btn-otro-azar");
    const cuerpoModalAzar = document.getElementById("cuerpo-modal-azar");
    const modalEl = document.getElementById("modalJuegoAzar");
    const modalBootstrap = modalEl ? new bootstrap.Modal(modalEl) : null;

    function mostrarJuegoAleatorio() {
        if (!cuerpoModalAzar) return;
        const indice = Math.floor(Math.random() * juegos2008.length);
        const juego = juegos2008[indice];
        cuerpoModalAzar.innerHTML = `
            <h4 class="fw-bold mb-2">${juego.nombre}</h4>
            <p class="text-muted mb-2">Género: ${juego.genero}</p>
            <span class="badge bg-success fs-6">Calificación: ${juego.calif}</span>
        `;
    }

    if (btnJuegoAzar && modalBootstrap) {
        btnJuegoAzar.addEventListener("click", () => {
            mostrarJuegoAleatorio();
            modalBootstrap.show();
        });
    }

    if (btnOtroAzar) {
        btnOtroAzar.addEventListener("click", mostrarJuegoAleatorio);
    }

    // Envío del formulario de votación
    const formEncuesta = document.getElementById("form-encuesta-2008");
    const respuestaEncuesta = document.getElementById("respuesta-encuesta");

    if (formEncuesta && respuestaEncuesta) {
        formEncuesta.addEventListener("submit", (e) => {
            e.preventDefault();
            const user = document.getElementById("username").value.trim();
            const fav = document.getElementById("videojuego-favorito").value.trim();

            if (!user || !fav) {
                respuestaEncuesta.innerHTML = `<div class="alert alert-danger mb-0">Completa tu username y tu videojuego favorito.</div>`;
                return;
            }

            respuestaEncuesta.innerHTML = `<div class="alert alert-success mb-0">¡Gracias por votar, <strong>${user}</strong>! Registraste <strong>${fav}</strong>.</div>`;
            formEncuesta.reset();
        });
    }
});