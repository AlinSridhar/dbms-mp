const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const app = express();
app.use(express.json());
app.use(cors());
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '@l1n',
  database: 'ecomm'
});

app.post('/register',async(req,res)=>{
    const user = req.body;
    const hashedPassword = await bcrypt.hash(user.password, 10);
    if(!user.fname || !user.lname || !user.email || !user.password || !user.confirmPassword || !user.age || !user.state){
        return res.status(400).json({ message: 'All fields are required' });
    }

    if(user.password != user.confirmPassword){
        return res.status(400).json({ message: 'Passwords do not match' });
    }

    const sql = 'INSERT INTO users (fname,lname,email,password,age,state) VALUES (?, ?, ?, ?, ?, ?)';

    db.query(sql, [user.fname,user.lname,user.email,hashedPassword,user.age,user.state], (err, result) => {
        if (err) {
            console.error('Error inserting user:', err);
            return res.status(500).json({ message: 'Internal server error' });
        }
        res.status(201).json({ message: 'User registered successfully', user: { ...user, password: undefined } });
})});

app.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }
    const sql = 'SELECT * FROM users WHERE email = ?';
    db.query(sql, [email], async (err, results) => {
        if (err) {
            console.error('Error fetching user:', err);
            return res.status(500).json({ message: 'Internal server error' });
        }
        if (results.length === 0) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        const user = results[0];
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        res.status(200).json({ message: 'Login successful', user: { ...user, password: undefined } });
})});

app.get('/products', (req, res) => {
    const sql = 'SELECT * FROM product';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching products:', err);
            return res.status(500).json({ message: 'Internal server error' });
        }
        res.status(200).json(results);
    });
});

app.get('/products/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'SELECT * FROM products WHERE id = ?';

    db.query(sql, [id], (err, results) => {
        if (err) {
            console.error('Error fetching product:', err);
            return res.status(500).json({ message: 'Internal server error' });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json(results[0]);
    });
});

app.post('/order',(req,res)=>{
    const { userId, productId, quantity,address } = req.body;
    const sql = 'INSERT INTO orders (user_id, product_id, quantity,address) VALUES (?, ?, ?, ?)';
    db.query(sql, [userId, productId, quantity,address], (err, result) => {
        if (err) {
            console.error('Error creating order:', err);
            return res.status(500).json({ message: 'Internal server error' });
        }
        res.status(201).json({ message: 'Order created successfully', orderId: result.insertId });
    });
});

app.get('/catgories', (req, res) => {
    const sql = 'SELECT category from products';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching products:', err);
            return res.status(500).json({ message: 'Internal server error' });
        }
        res.status(200).json(results);
    });
});

app.listen(3001, () => {
    console.log('Server is running on port 3001');
});