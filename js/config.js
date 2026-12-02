// ===== CONFIGURACIÓN DE AprendeVideoIA (lo único que hay que completar) =====
export const CONFIG = {
  // Firebase > Configuración del proyecto > Tus apps > Web (copiar tal cual)
  firebase: {
    apiKey: "AIzaSyBa51TfErORQyt4YpQBJrOxZYSl7HdoJss",
    authDomain: "aprenvideoia.firebaseapp.com",
    projectId: "aprenvideoia",
    storageBucket: "aprenvideoia.firebasestorage.app",
    messagingSenderId: "162863720151",
    appId: "1:162863720151:web:454f004760c282a7f6b292"
  },
  adminEmails: ["cursos.academiadelexito@gmail.com"], // el mismo correo de firestore.rules
  hotmartCheckout: "https://pay.hotmart.com/X106785332F?off=4mjp36fj",   // link de pago del producto en Hotmart, ej. https://pay.hotmart.com/A12345678B
  pixelId: "1556821119554950",           // número del pixel de Meta (solo dígitos). Vacío = no se carga
  whatsapp: "56993992990",
  comunidad: "",         // link del grupo de la comunidad (WhatsApp o Telegram). Vacío = se oculta el botón
  sitio: "https://aprendevideoia.github.io"   // cambiar a https://aprendevideoia.com cuando el dominio esté conectado
};
