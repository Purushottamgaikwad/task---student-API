const express = require('express');
const pool = require('./config/db');
const studentRoutes = require("./routes/studentRoutes");
require('dotenv').config();

const app = express();
app.use(express.json());

app.use("/api/students", studentRoutes);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>{
    console.log(`server is running on http://localhost:${PORT}`);
});