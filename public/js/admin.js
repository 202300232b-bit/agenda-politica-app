import { db, auth } from "./firebase-config.js";
import { GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const vistaLogin = document.getElementById("vista-login");
const vistaPanel = document.getElementById("vista-panel");
const btnLogout = document.getElementById("btn-logout");

// Configurar proveedor de Google para mostrar siempre el selector de cuentas
const provider = new GoogleAuthProvider();
provider.setCustomParameters({
    prompt: "select_account"
});

// 1. Control de Sesión Firebase Auth (Acceso directo con Google)
onAuthStateChanged(auth, (user) => {
    const errorMsg = document.getElementById("error-login");

    if (user) {
        if (errorMsg) errorMsg.textContent = "";
        vistaLogin.style.display = "none";
        vistaPanel.style.display = "block";
        btnLogout.style.display = "inline-block";
        cargarTablaNoticias();
    } else {
        vistaLogin.style.display = "block";
        vistaPanel.style.display = "none";
        btnLogout.style.display = "none";
    }
});

// Función para abrir el cuadro de cuentas de Gmail
async function iniciarSesionConGoogle() {
    const errorMsg = document.getElementById("error-login");
    try {
        if (errorMsg) errorMsg.textContent = "";
        await signInWithPopup(auth, provider);
    } catch (err) {
        console.error("Error Auth:", err);
        if (errorMsg) {
            errorMsg.textContent = "Haz clic en el botón para seleccionar tu cuenta de Google.";
        }
    }
}

// Conectar el botón de Google de admin.html
const btnGoogle = document.getElementById("btn-google-login");
if (btnGoogle) {
    btnGoogle.addEventListener("click", iniciarSesionConGoogle);
}

btnLogout.addEventListener("click", () => signOut(auth));

// 2. Crear y Actualizar Noticias (CRUD)
let noticiasCache = [];
const formNoticia = document.getElementById("form-noticia");
const inputId = document.getElementById("noticia-id");
const btnCancelar = document.getElementById("btn-cancelar-edicion");

formNoticia.addEventListener("submit", async (e) => {
    e.preventDefault();
    const datos = {
        titulo: document.getElementById("noticia-titulo").value.trim(),
        categoria: document.getElementById("noticia-categoria").value,
        imagenUrl: document.getElementById("noticia-imagen").value,
        descripcion: document.getElementById("noticia-descripcion").value.trim(),
        autorEmail: auth.currentUser?.email || "admin@agendapolitica.pe"
    };

    try {
        if (inputId.value) {
            await updateDoc(doc(db, "noticias", inputId.value), datos);
            alert("Noticia actualizada con éxito.");
        } else {
            datos.fechaCreacion = serverTimestamp();
            await addDoc(collection(db, "noticias"), datos);
            alert("Noticia publicada en vivo.");
        }
        resetearFormulario();
    } catch (err) {
        alert("Error al guardar: " + err.message);
    }
});

function resetearFormulario() {
    formNoticia.reset();
    inputId.value = "";
    document.getElementById("titulo-form-crud").textContent = "Publicar Nueva Noticia";
    document.getElementById("btn-guardar-noticia").textContent = "Publicar Noticia";
    btnCancelar.style.display = "none";
}

btnCancelar.addEventListener("click", resetearFormulario);

// 3. Listar, Editar y Eliminar Noticias
function cargarTablaNoticias() {
    const tbody = document.getElementById("tabla-noticias-body");
    const q = query(collection(db, "noticias"), orderBy("fechaCreacion", "desc"));

    onSnapshot(q, (snapshot) => {
        noticiasCache = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
        if (noticiasCache.length === 0) {
            tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;">Aún no hay noticias publicadas.</td></tr>`;
            return;
        }
        tbody.innerHTML = noticiasCache.map(n => `
            <tr>
                <td><strong>${n.titulo}</strong></td>
                <td>${n.categoria}</td>
                <td>
                    <button class="btn-accion btn-editar" onclick="prepararEdicion('${n.id}')">Editar</button>
                    <button class="btn-accion btn-eliminar" onclick="eliminarNoticia('${n.id}')">Borrar</button>
                </td>
            </tr>
        `).join("");
    });
}

window.prepararEdicion = (id) => {
    const n = noticiasCache.find(item => item.id === id);
    if (!n) return;
    inputId.value = n.id;
    document.getElementById("noticia-titulo").value = n.titulo;
    document.getElementById("noticia-categoria").value = n.categoria;
    document.getElementById("noticia-imagen").value = n.imagenUrl;
    document.getElementById("noticia-descripcion").value = n.descripcion;
    document.getElementById("titulo-form-crud").textContent = "Editando Noticia";
    document.getElementById("btn-guardar-noticia").textContent = "Guardar Cambios";
    btnCancelar.style.display = "inline-block";
    window.scrollTo({ top: 0, behavior: "smooth" });
};

window.eliminarNoticia = async (id) => {
    if (confirm("¿Seguro que deseas eliminar esta noticia permanentemente?")) {
        await deleteDoc(doc(db, "noticias", id));
    }
};