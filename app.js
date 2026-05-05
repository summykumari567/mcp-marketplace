const express = require("express");
const cors = require("cors");
const toolRoutes = require("./routes/toolRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/tools", toolRoutes);

app.listen(5000, () => console.log("Server running on 5000"));