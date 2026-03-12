const express=require('express');
const app=express();
const db=require('./db');
require('dotenv').config();

const bodyParser=require('body-parser');
app.use(bodyParser.json()); //req bpody ko json format me parse krne ke liye
const PORT=process.env.PORT || 3000;


const userRoutes=require('./routes/userRoutes');
app.use('/user',userRoutes);

app.listen(PORT,()=>{
    console.log('server is running on port 3000');
})