const express = require("express");
const { admin, db } = require("../firebase");

const router = express.Router();

// ===============================
// CREATE OWNER (ADMIN ONLY)
// ===============================
router.post("/create", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: "Data tidak lengkap" });
    }

    // 1️⃣ Buat akun Auth
    const userRecord = await admin.auth().createUser({
      email,
      password,
    });

    const ownerId = userRecord.uid;

    // 2️⃣ Simpan ke Firestore
    await db.collection("users").doc(ownerId).set({
      owner_id: ownerId,
      name,
      email,
      phone,
      role: "owner",
      created_at: admin.firestore.FieldValue.serverTimestamp(),
      updated_at: admin.firestore.FieldValue.serverTimestamp(),
    });

    return res.json({
      success: true,
      ownerId,
    });
  } catch (error) {
    console.error("CREATE OWNER ERROR:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
