const fs = require("fs");
const db = require("./models/db");

const schema = fs.readFileSync("./database/schema.sql").toString();

db.serialize(() => {
   db.exec(schema, (err) => {
      if(err){
         console.log("Schema error:", err.message);
      }else{
         console.log("Tables Created");
      }
   });
});

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const prescriptionRoutes = require("./routes/prescriptionRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/prescriptions", prescriptionRoutes);

app.listen(3000, ()=>{
    console.log("Server running on port 3000");
});