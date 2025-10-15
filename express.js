const express = require('express');
require('dotenv').config();
const connectDB = require('./config/db');
connectDB();
const app = express();
app.use(express.json());
app.get('/',(req,res)=>{
    res.send("hello world ");
})
const authRoutes = require('./routes/authroutes.js');
const habitRoutes = require('./routes/habitRoutes.js');
app.use('/api/auth', authRoutes);
app.use('/api/habits', habitRoutes);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {console.log(` http://localhost:${PORT}`)
});
