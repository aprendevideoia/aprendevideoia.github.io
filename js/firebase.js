// Conexión con Firebase: cuentas, base de datos, videos y funciones del servidor
import { CONFIG } from "./config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider,
  sendPasswordResetEmail, sendEmailVerification, signOut, updateProfile, connectAuthEmulator } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, updateDoc, deleteDoc, serverTimestamp, collection, query, where, orderBy, limit, getDocs, onSnapshot, connectFirestoreEmulator } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { getStorage, ref as sref, getDownloadURL, connectStorageEmulator } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-storage.js";
import { getFunctions, httpsCallable, connectFunctionsEmulator } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-functions.js";

export const CONFIGURADO = !!CONFIG.firebase.apiKey;
export const app = initializeApp(CONFIGURADO ? CONFIG.firebase : { apiKey: "demo", projectId: "demo-aprendevideoia", appId: "demo" });
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app, CONFIGURADO ? undefined : "gs://demo-aprendevideoia.appspot.com");
const fns = getFunctions(app, "us-central1");

// Solo para pruebas en este computador con los emuladores de Firebase (?emu=1 en localhost)
const EMU = ["localhost", "127.0.0.1"].includes(location.hostname) && (new URLSearchParams(location.search).has("emu") || sessionStorage.getItem("emu"));
if (EMU) {
  sessionStorage.setItem("emu", "1");
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
  connectStorageEmulator(storage, "127.0.0.1", 9199);
  connectFunctionsEmulator(fns, "127.0.0.1", 5001);
}
export const LISTO = CONFIGURADO || EMU;

export { CONFIG, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider,
  sendPasswordResetEmail, sendEmailVerification, signOut, updateProfile, doc, getDoc, setDoc, updateDoc, deleteDoc, serverTimestamp,
  collection, query, where, orderBy, limit, getDocs, onSnapshot };

export const isAdmin = u => !!u && !!u.email && CONFIG.adminEmails.map(e => e.toLowerCase()).includes(u.email.toLowerCase());
export const videoURL = id => getDownloadURL(sref(storage, "clases/" + id + ".mp4"));
export const archivoURL = name => getDownloadURL(sref(storage, "clases/" + name));
export const reclamarCompra = () => httpsCallable(fns, "reclamarCompra")({}).then(r => r.data);
export const emitirCertificado = name => httpsCallable(fns, "emitirCertificado")({ name }).then(r => r.data);
export const wa = txt => "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(txt);

// Link de pago en Hotmart con el correo y el nombre ya escritos; xcod lleva el id de la cuenta para activarla sola
export function linkHotmart(user, name) {
  if (!CONFIG.hotmartCheckout) return "";
  const u = new URL(CONFIG.hotmartCheckout);
  if (user) {
    if (user.email) u.searchParams.set("email", user.email);
    if (name || user.displayName) u.searchParams.set("name", name || user.displayName);
    u.searchParams.set("xcod", user.uid);
  }
  u.searchParams.set("checkoutMode", "10");
  return u.toString();
}

// Crea el perfil del alumno la primera vez (siempre sin acceso)
export async function ensureProfile(user, name) {
  const r = doc(db, "users", user.uid);
  const s = await getDoc(r);
  if (s.exists()) return s.data();
  const data = { name: String(name || user.displayName || (user.email || "").split("@")[0]).trim().slice(0, 60), email: (user.email || "").toLowerCase(), access: false, createdAt: serverTimestamp() };
  await setDoc(r, data);
  return { ...data, _nuevo: true };
}

export function authError(e) {
  const c = (e && e.code) || "";
  const M = {
    "auth/invalid-email": "El correo no es válido.",
    "auth/missing-password": "Escribe tu contraseña.",
    "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
    "auth/email-already-in-use": "Ese correo ya tiene una cuenta. Entra con «Ingresar».",
    "auth/invalid-credential": "Correo o contraseña incorrectos.",
    "auth/wrong-password": "Correo o contraseña incorrectos.",
    "auth/user-not-found": "No hay una cuenta con ese correo.",
    "auth/too-many-requests": "Demasiados intentos. Espera un momento e intenta de nuevo.",
    "auth/popup-closed-by-user": "Se cerró la ventana de Google antes de terminar.",
    "auth/network-request-failed": "Sin conexión. Revisa tu internet.",
    "auth/unauthorized-domain": "Este dominio no está autorizado en Firebase (Authentication > Configuración > Dominios autorizados)."
  };
  return M[c] || "Ocurrió un error. Intenta de nuevo." + (c ? " (" + c + ")" : "");
}

// Aviso visible cuando falta completar js/config.js
export function avisoConfig() {
  if (LISTO) return;
  const d = document.createElement("div");
  d.className = "demo";
  d.textContent = "Falta conectar Firebase: completa js/config.js para que funcionen las cuentas y el aula.";
  document.body.prepend(d);
}
