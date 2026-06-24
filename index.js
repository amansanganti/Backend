require('dotenv').config()

const express = require('express');
// import express from 'express'; also can be used like this
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/instagram', (req , res) =>{
    res.send('aman.s_1411')
})

app.get('/twitter', (req , res) =>{
    res.send('aman_sanganti')
})

app.get('/login', (req, res) => {
    res.send('<h1> Login Page </h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});