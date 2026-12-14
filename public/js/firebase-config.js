import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// REEMPLAZA ESTE BLOQUE CON LOS DATOS QUE TE DARÁ LA CONSOLA DE FIREBASE
const firebaseConfig = {

    apiKey: "AIzaSyAEWnp-yZRDz67vMnOKciZ5JlydfTL99BY",

    authDomain: "agenda-politica-anta.firebaseapp.com",

    projectId: "agenda-politica-anta",

    storageBucket: "agenda-politica-anta.firebasestorage.app",

    messagingSenderId: "597011849457",

    appId: "1:597011849457:web:de1c10be063375dbd34950"

};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);