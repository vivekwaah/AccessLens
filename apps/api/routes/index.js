const express = require("express");
const router = express.Router();
const { checkAccessibility2 } = require("../controllers/urlController");

router.post("/check-accessibility", checkAccessibility2);

module.exports = router;
