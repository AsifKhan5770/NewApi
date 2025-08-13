const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = 3000;

// Set view engine
// app.set('view engine', 'ejs');

const uri = 'mongodb+srv://Asifkhan5770:Affan123@cluster0.jvjmwf8.mongodb.net/nodeDB';

// 1️⃣ Define Schema & Model
const userSchema = new mongoose.Schema({
    id: Number,
    name: String
    
});
const User = mongoose.model('users', userSchema);

const productSchema = new mongoose.Schema({
    name: String,
    cat: String,
    price: Number,
});
const Product = mongoose.model('products', userSchema);

app.get('/users', async (req, res) => {
    const users = await User.find();
    res.send({users})
    // res.render('index', { message: 'hello world' });
});

app.get('/products', async (req, res) => {
    const products = await Product.find();
    res.send({products})
    // res.render('index', { message: 'hello world' });
});

// Check DB connection
const connectDB = async () => {
    try {
        await mongoose.connect(uri);
        console.log('✅ Connected to MongoDB Atlas');
    } catch (err) {
        console.error('❌ Connection error:', err);
    }
};
connectDB();

// Check server connection 
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});