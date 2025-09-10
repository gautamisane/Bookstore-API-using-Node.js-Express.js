// create express app
const express = require('express');
const app = express();
const PORT = 3000;
const session = require('express-session');
const jwt = require('jsonwebtoken');
const genl_routes = require('./router/general.js'); // for public access
const customer_routes = require('./router/auth_users.js').authenticated; // for registered users

// Middleware to handle JSON reques
app.use(express.json());

app.use('/', genl_routes);
app.use('/customer', customer_routes)

app.use("/customer/auth", function auth(req, res, next) {
    // Get token from Authorization header from protected route API request
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(403).json({ message: "Authorization header missing" });
    }
    // Split Bearer and token to get the token
    const token = authHeader.split(' ')[1];
    jwt.verify(token, "access", (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Invalid or expired token" });
        }
        req.user = user; // attach decoded token payload
        next(); // allow the request to proceed
    })
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
});