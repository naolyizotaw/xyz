const express = require("express");
const { register, login, createUser } = require("../controllers/authController");
const { verifyToken } = require('../middlewares/authMiddleware');
const authorizeRoles = require("../middlewares/roleMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// only for Admin
router.post("/create", verifyToken, authorizeRoles("admin"), createUser);

// only for Admin
router.get("/admin", verifyToken, authorizeRoles("admin"), (req, res) => {
    res.json({ message: "Welcome Admin!" })
});

// only for Admin and manager
router.get("/manager", verifyToken, authorizeRoles("admin", "manager"), (req, res) => {
    res.json({ message: "Welcome Manager!" })
});

// only for all access
router.get("/user", verifyToken, authorizeRoles("admin", "manager", "user"), (req, res) => {
    res.json({ message: "Welcome User!" })
});

module.exports = router;