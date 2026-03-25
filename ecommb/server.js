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

    const sql = 'insert into users (fname,lname,email,password,age,state) values (?, ?, ?, ?, ?, ?)';

    db.query(sql, [user.fname,user.lname,user.email,hashedPassword,user.age,user.state], (err, result) => {
        if (err) {
            console.error('Error inserting user:', err);
            return res.status(500).json({ message: 'error' });
        }
        res.status(201).json({ message: 'User registered successfully', user: { ...user, password: undefined } });
})});

app.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }
    const sql = 'select * from users where email = ?';
    db.query(sql, [email], async (err, results) => {
        if (err) {
            console.error('Error fetching user:', err);
            return res.status(500).json({ message: 'error' });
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
    const { sort } = req.query;
    let sql = 'select * from product';
    
    if (sort === 'low') {
        sql += ' order by price asc';
    } else if (sort === 'high') {
        sql += ' order by price desc';
    }
    
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching products:', err);
            return res.status(500).json({ message: 'error' });
        }
        res.status(200).json(results);
    });
});

app.get('/products/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'select * from product where pid = ?';

    db.query(sql, [id], (err, results) => {
        if (err) {
            console.error('Error fetching product:', err);
            return res.status(500).json({ message: 'error' });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json(results[0]);
    });
});

app.post('/order',(req,res)=>{
    const { userid, productid, quantity, total_price } = req.body;
    const sql = 'insert into orders (userid, productid, quantity, total_price) values (?, ?, ?, ?)';
    db.query(sql, [userid, productid, quantity, total_price], (err, result) => {
        if (err) {
            console.error('Error creating order:', err);
            return res.status(500).json({ message: 'error' });
        }
        res.status(201).json({ message: 'Order created successfully', orderId: result.insertId });
    });
});

app.get('/myorders/:userid', (req, res) => {
    const { userid } = req.params;
    const sql = `
        select o.orderid, o.quantity, o.total_price, p.pname, p.img, p.pid 
        from orders o, product p
        where o.productid = p.pid and o.userid = ?
    `;
    db.query(sql, [userid], (err, results) => {
        if (err) {
            console.error('Error fetching orders:', err);
            return res.status(500).json({ message: 'error' });
        }
        res.status(200).json(results);
    });
});

app.get('/myorders/:userid/summary', (req, res) => {
    const { userid } = req.params;
    const sql = `
        select o.userid, count(*) as order_count, sum(o.total_price) as total_spent
        from orders o
        where o.userid = ?
        group by o.userid
    `;
    db.query(sql, [userid], (err, results) => {
        if (err) {
            console.error('Error fetching order summary:', err);
            return res.status(500).json({ message: 'error' });
        }
        if (results.length === 0) {
            return res.status(200).json({ order_count: 0, total_spent: 0 });
        }
        res.status(200).json(results[0]);
    });
});

app.delete('/orders/:orderid', (req, res) => {
    const { orderid } = req.params;
    const sql = 'delete from orders where orderid = ?';
    db.query(sql, [orderid], (err, result) => {
        if (err) {
            console.error('Error deleting order:', err);
            return res.status(500).json({ message: 'error' });
        }
        res.status(200).json({ message: 'Order deleted successfully' });
    });
});

app.get('/catgories', (req, res) => {
    const sql = 'select category from products';
    db.query(sql, (err, results) => {
        if (err) {
            console.error('Error fetching products:', err);
            return res.status(500).json({ message: 'error' });
        }
        res.status(200).json(results);
    });
});

app.get('/reviews/:productid', (req, res) => {
    const { productid } = req.params;
    const sql = `
        select r.review as text, u.fname, u.lname 
        from reviews r, users u
        where r.userid = u.userid and r.productid = ?
    `;
    db.query(sql, [productid], (err, results) => {
        if (err) {
            console.error('Error fetching reviews:', err);
            return res.status(500).json({ message: 'error' });
        }
        res.status(200).json(results);
    });
});

app.post('/reviews', (req, res) => {
    const { productid, userid, review } = req.body;
    if (!productid || !userid || !review) {
        return res.status(400).json({ message: 'productid, userid, and review are required' });
    }
    const sql = 'insert into reviews (productid, userid, review) values (?, ?, ?) on duplicate key update review = values(review)';
    db.query(sql, [productid, userid, review], (err, result) => {
        if (err) {
            console.error('Error adding review:', err);
            return res.status(500).json({ message: 'error' });
        }
        res.status(201).json({ message: 'Review added successfully' });
    });
});

app.post('/wishlist',(req,res)=>{
    const {userid,productid} = req.body;
    const query = 'insert into wishlist (userid,productid) values(?,?)';
    db.query(query,[userid,productid],(err,result)=>{
        if(err){
            console.error('Error adding to wishlist:', err);
            return res.status(500).json({ message: 'error' });
        }        res.status(201).json({ message: 'Added to wishlist successfully' });
    });
})

app.get('/wishlist/:userid', (req, res) => {
    const { userid } = req.params;
    const sql = `select * from wishlist w,product p where w.userid = ? and w.productid = p.pid;`;
    db.query(sql, [userid], (err, results) => {
        if (err) {
            console.error('Error fetching wishlist:', err);
            return res.status(500).json({ message: 'error' });
        }
        res.status(200).json(results);
    });
});

app.delete('/wishlist/:userid/:productid', (req, res) => {
    const { userid, productid } = req.params;
    const sql = 'delete from wishlist where userid = ? and productid = ?';
    db.query(sql, [userid, productid], (err, result) => {
        if (err) {
            console.error('Error deleting from wishlist:', err);
            return res.status(500).json({ message: 'error' });
        }
        res.status(200).json({ message: 'Removed from wishlist successfully' });
    });
});

app.post('/sell', (req, res) => {
    const { pname, description, category, price, img } = req.body;
    if (!pname || !price)
        return res.status(400).json({ message: 'Product name and price are required' });
    const sql = 'insert into product (pname, description, category, price, img) values (?, ?, ?, ?, ?)';
    db.query(sql, [pname, description, category, price, img], (err, result) => {
        if (err) {
            console.error('Error adding product:', err);
            return res.status(500).json({ message: 'error' });
        }
        res.status(201).json({ message: 'Product added for sale successfully', pid: result.insertId });
    });
});

app.put('/orders/:orderid', (req, res) => {
    const { orderid } = req.params;
    const { quantity } = req.body;
    if (!quantity || quantity < 1) {
        return res.status(400).json({ message: 'Quantity must be at least 1' });
    }
    const getPriceSql = `select p.price from orders o, product p where o.productid = p.pid and o.orderid = ?`;
    db.query(getPriceSql, [orderid], (err, results) => {
        if (err) {
            console.error('Error fetching order:', err);
            return res.status(500).json({ message: 'error' });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Order not found' });
        }
        const unitPrice = results[0].price;
        const newTotal = unitPrice * quantity;
        const updateSql = 'update orders set quantity = ?, total_price = ? where orderid = ?';
        db.query(updateSql, [quantity, newTotal, orderid], (err2, result) => {
            if (err2) {
                console.error('Error updating order:', err2);
                return res.status(500).json({ message: 'error' });
            }
            res.status(200).json({ message: 'Order updated successfully', total_price: newTotal });
        });
    });
});

app.listen(3001, () => {
    console.log('Server is running on port 3001');
});