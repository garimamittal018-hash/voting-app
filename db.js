 //connection btw node js and mongodb
 const mongoose = require('mongoose');
 require('dotenv').config();
 const mongourl = process.env.MONGODB_URI 
    
    mongoose.connect(mongourl);
    const db = mongoose.connection;

    db.on('connected', () => {
        console.log('connected to mongoDB successfully');
    })

    db.on('error', (err) => {
        console.log('error in connecting to mongoDB', err);
    })

    db.on('disconnected', () => {
        console.log('disconnected from mongoDB');
    })

    module.exports = db;