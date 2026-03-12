const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const libros = [
 { id:1, titulo:"Harry Potter" },
 { id:2, titulo:"El Principito" },
 { id:3, titulo:"Cien años de soledad" },
 { id:4, titulo:"Don Quijote" }
];

app.get("/libros",(req,res)=>{

 const buscar = req.query.buscar;

 if(buscar){

  const resultado = libros.filter(l =>
     l.titulo.toLowerCase().includes(buscar.toLowerCase())
  );

  return res.json(resultado);

 }

 res.json(libros);

});

app.listen(3000,()=>{
 console.log("Servidor corriendo en puerto 3000");
});