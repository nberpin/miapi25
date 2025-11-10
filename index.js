const express= require('express');
const app=express();
const port=3000;

app.get('/', (req, res)=> res.send("Hola mundo"));
app.get('/secreto', (req, res)=> res.send("Esto es un secreto"));
app.get('/products/:id', (req, res)=> {
    console.log(req.params);
    res.json({
    'name:':'Teclado',
    'price': 208,
    'category':'technology'
    })
}  );

app.listen (port, (req,res)=>{console.log("Aplicación escuchando en el ${port}")});
