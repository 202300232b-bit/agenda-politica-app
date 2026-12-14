import { db } from "./firebase-config.js";
import { collection, onSnapshot, query, orderBy, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 1. Menú móvil y Reproductor en Vivo
const btnMenu = document.getElementById("btn-menu");
const menuPrincipal = document.getElementById("menu-principal");
if (btnMenu) {
    btnMenu.addEventListener("click", () => menuPrincipal.classList.toggle("abierto"));
}

const btnEnVivo = document.getElementById("btn-en-vivo");
const cajaRadio = document.getElementById("caja-radio");
if (btnEnVivo) {
    btnEnVivo.addEventListener("click", () => cajaRadio.classList.toggle("activo"));
}

// 2. Noticias en tiempo real y Filtros por Categoría
let todasLasNoticias = [];
let categoriaActual = "Todas";
const contenedorNoticias = document.getElementById("contenedor-noticias");

const qNoticias = query(collection(db, "noticias"), orderBy("fechaCreacion", "desc"));
onSnapshot(qNoticias, (snapshot) => {
    todasLasNoticias = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    renderizarNoticias();
}, (error) => {
    console.error("Error cargando noticias:", error);
    contenedorNoticias.innerHTML = `<p style="background:#fff; padding:20px; border-radius:12px; text-align:center;">Falta configurar tus credenciales en <b>firebase-config.js</b>.</p>`;
});

function renderizarNoticias() {
    const filtradas = categoriaActual === "Todas"
        ? todasLasNoticias
        : todasLasNoticias.filter(n => n.categoria === categoriaActual);

    if (filtradas.length === 0) {
        contenedorNoticias.innerHTML = `<p style="background:#fff; padding:20px; border-radius:12px; text-align:center;">No hay noticias publicadas en esta categoría aún.</p>`;
        return;
    }

    contenedorNoticias.innerHTML = filtradas.map(noticia => `
        <article class="tarjeta-noticia">
            <div class="tarjeta-imagen-wrapper">
                <span class="categoria-tag">${noticia.categoria || "Actualidad"}</span>
                <img src="${noticia.imagenUrl || 'img/entrevista.jpg'}" alt="${noticia.titulo}" class="img-noticia">
            </div>
            <div class="tarjeta-cuerpo">
                <h3>${noticia.titulo}</h3>
                <p>${noticia.descripcion}</p>
                <button class="btn-secundario" onclick="abrirModalNoticia('${noticia.id}')">Ver más</button>
            </div>
        </article>
    `).join("");
}

document.querySelectorAll(".btn-filtro").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".btn-filtro").forEach(b => b.classList.remove("activo"));
        btn.classList.add("activo");
        categoriaActual = btn.dataset.cat;
        renderizarNoticias();
    });
});

// 3. Modal de Detalle de Noticia
window.abrirModalNoticia = (id) => {
    const noticia = todasLasNoticias.find(n => n.id === id);
    if (!noticia) return;
    document.getElementById("modal-img").src = noticia.imagenUrl || "img/entrevista.jpg";
    document.getElementById("modal-cat").textContent = noticia.categoria || "Actualidad";
    document.getElementById("modal-titulo").textContent = noticia.titulo;
    document.getElementById("modal-desc").textContent = noticia.descripcion;
    document.getElementById("modal-noticia").classList.add("abierto");
};

document.getElementById("cerrar-modal")?.addEventListener("click", () => {
    document.getElementById("modal-noticia").classList.remove("abierto");
});

// 4. Formulario de Contacto Ciudadano
const formContacto = document.getElementById("form-contacto");
formContacto?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const estado = document.getElementById("estado-contacto");
    estado.style.color = "#008f39";
    estado.textContent = "Enviando mensaje...";

    try {
        await addDoc(collection(db, "mensajes"), {
            nombre: document.getElementById("contacto-nombre").value.trim(),
            correo: document.getElementById("contacto-correo").value.trim(),
            mensaje: document.getElementById("contacto-mensaje").value.trim(),
            fechaEnvio: serverTimestamp()
        });
        estado.textContent = "¡Mensaje enviado correctamente! Gracias por comunicarte con Agenda Política.";
        formContacto.reset();
    } catch (err) {
        estado.style.color = "#dc3545";
        estado.textContent = "Error al enviar el mensaje. Verifica tu conexión a Firebase.";
    }
});