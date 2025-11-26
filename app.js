const express = require('express');
const app = express();
const path = require('path');

//Middleware
app.use(express.json());
app.use(express.urlencoded({extended: true }));

//static folder for homework uploads
app.use('/uploads/homework', express.static(path.join(__dirname, 'uploads/homework')));

//Routes
const authRoutes = require('./src/routes/authRoutes');
const courseRoutes = require('./src/routes/courseRoutes');
const enrollmentRoutes = require('./src/routes/enrollmentRoutes');
const homeworkRoutes = require('./src/routes/homewrokRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/couser', courseRoutes);
app.use('/api/enrollments', enrollmentRoutesRoutes);
app.use('/api/homeworks', homeworkRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server Error', error: err.message });
});
module.exports = app;