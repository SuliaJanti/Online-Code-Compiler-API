


const express = require("express");
const router = express.Router();

router.use(require("./execute"));
router.use(require("./status"));

module.exports = router;