const express = require('express');
const morgan = require('morgan');

const app = express();
const PORT = 3000;

app.use(morgan('dev'));         
app.use(express.json());        

app.get('/', (req, res) => {
  res.send('Welcome to the Student Information Server!');
});

app.get('/about', (req, res) => {
  res.send('Name: Dakshat Jain\nRoll No: 10663\nCourse: Computer Engineering');
});

app.get('/contact', (req, res) => {
  res.send('Email: dakshat@gmail.com\nPhone: +91-9876543XXX');
});

app.post('/register', (req, res) => {
  res.status(201).json({ status: 201, message: 'Student registered successfully!' });
});

app.put('/update', (req, res) => {
  res.status(200).json({ status: 200, message: 'Student record updated successfully!' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});