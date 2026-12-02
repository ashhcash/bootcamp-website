const mongoose = require('mongoose');

const connectDB = async() => {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log('Database name:', mongoose.connection.name);

    console.log(`MongoDB Connected ${conn.connection.host}`.cyan.underline.bold);
}

module.exports = connectDB;