const express = require("express");
const validateInput = require("../middlewares/input.validation");
const {signup,signin} = require("../controllers/auth.controller");
const router = express.Router();

/**
 * - Authentication Routes
 * - /signup /signin
 **/  

router.post("/signup",validateInput,signup);
router.post("/signin",signin);

module.exports = router;