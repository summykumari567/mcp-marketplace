const express = require("express");
const router = express.Router();
const controller = require("../controllers/toolController");

router.get("/", controller.getTools);
router.post("/", controller.addTool);

module.exports = router;