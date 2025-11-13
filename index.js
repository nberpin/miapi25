const express= require('express');
const apiRouter = require('./server');
const app=express();
const port=3000;
app.use(express.json());
apiRouter(app);

app.get('/', (req, res)=> res.send("Hola mundo"));
app.get('/secreto', (req, res)=> res.send("Esto es un secreto"));


app.listen (port, (req,res)=>{console.log("Aplicación escuchando en el ${port}")});
