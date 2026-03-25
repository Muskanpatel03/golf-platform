const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://muskanpatel2003731_db_user:wbHb86A0ZpVFornN@cluster0.k95f1qx.mongodb.net/?appName=Cluster0")
.then(()=>console.log("DB Connected"))
.catch(err=>console.log(err));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/scores", require("./routes/scoreRoutes"));
app.use("/api/charity", require("./routes/charityRoutes"));
app.use("/api/draw", require("./routes/drawRoutes"));

app.listen(5000, ()=> console.log("Server running"));