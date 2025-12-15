import express from "express";
import { admin, auth, db } from "../firebase.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: "Semua field wajib diisi" });
    }

    // ❌ JANGAN KIRIM phoneNumber KE AUTH
    const userRecord = await auth.createUser({
      email,
      password,
      displayName: name,
    });

    const uid = userRecord.uid;

    await db.collection("users").doc(uid).set({
      name,
      email,
      phone,
      role: "owner",
      owner_id: uid,
      profile_img: "",
      created_at: admin.firestore.FieldValue.serverTimestamp(),
      updated_at: admin.firestore.FieldValue.serverTimestamp(),
    });

    res.status(201).json({
      message: "Owner berhasil dibuat",
      ownerId: uid,
    });

  } catch (error) {
    console.error("🔥 CREATE OWNER ERROR FULL:", error);
    res.status(500).json({ message: error.message });
  }
});

export default router;
