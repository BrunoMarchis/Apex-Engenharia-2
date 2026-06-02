const express = require("express");
const path = require("path");
const db = require("./db");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/api/clientes", (req, res) => {

    const { nome, telefone, email, servico } = req.body;

    db.run(
        `INSERT INTO clientes(nome, telefone, email, servico)
         VALUES (?, ?, ?, ?)`,
        [nome, telefone, email, servico],
        function(err){

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                sucesso:true,
                id:this.lastID
            });
        }
    );
});

app.get("/api/clientes", (req,res)=>{

    db.all(
        "SELECT * FROM clientes ORDER BY id DESC",
        [],
        (err, rows)=>{

            if(err){
                return res.status(500).json(err);
            }

            res.json(rows);
        }
    );

});

app.listen(3000, ()=>{
    console.log("Servidor rodando");
});