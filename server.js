require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');

const connectToDB = require('./blog-api/database/mongodb');
const blogRoutes = require('./blog-api/routes/blogRoutes');
const errorHandler = require('./blog-api/middleware/blogErrorHandler');
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/blogs",  blogRoutes);

//global error handler
app.use(errorHandler);

connectToDB();

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
})

app.listen(process.env.PORT, () => {
    console.log(`Server started on port ${process.env.PORT}`);
})