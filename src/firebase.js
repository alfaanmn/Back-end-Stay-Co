const admin = require("firebase-admin");

// ⛔ JANGAN upload file ini ke GitHub
const serviceAccount = require("../serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

module.exports = { admin, db };
