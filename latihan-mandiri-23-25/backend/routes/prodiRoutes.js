
// Mini Project - Pertemuan 13-14: Route Prodi (sudah lengkap)

const express = require("express");
const router = express.Router();
const prodiController = require("../controllers/prodiController");
const verifyToken = require("../middlewares/verifyToken");

// GET tetap publik
router.get("/", prodiController.getAll);
router.get("/:id", prodiController.getById);

// POST, PUT, dan DELETE memerlukan autentikasi
router.post("/", verifyToken, prodiController.create);
router.put("/:id", verifyToken, prodiController.update);
router.delete("/:id", verifyToken, prodiController.remove);

module.exports = router;
