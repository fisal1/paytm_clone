const express = require("express");
const userR = require("./user");
const account = require("./account");

const router = express.Router();

router.use("/user", userR);
router.use("/account", account);
module.exports = router;
