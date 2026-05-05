const Tool = require("../models/toolModel");

exports.getTools = (req, res) => {
  res.json(Tool.getAllTools());
};

exports.addTool = (req, res) => {
  Tool.addTool(req.body);
  res.json({ message: "Tool added" });
};