const express = require("express");
const router = express.Router();
const { registerNgo, getNgo, deleteNgo } = require("../controllers/ngo");

router.post("/register", registerNgo); // 👈 NGO Signup route
router.get("/", getNgo);
router.delete("/:id", deleteNgo);
    
module.exports = router;
