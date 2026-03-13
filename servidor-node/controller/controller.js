const express = require('express');
const app = express.Router();

app.get("/usuario", ( req, res ) => {
    const usuarios = [
        {
            id: 1,
            nome: "Carlos",
            rg: "123456789",
        },
        {
            id: 2,
            nome: "Maria",
            rg: "987654321",
        },
    ]
    res.json(usuarios)
})

app.get("/site", ( req, res ) => {
    res.send("<p>Bem-vindo ao servidor Node.js</p><br><p>Este é um exemplo de rota simples</p>")
})

app.get("/calculo/:numero", ( req, res ) => {
    const numero = req.params.numero
    res.send(`O quadrado de ${numero} é ${numero * numero}`)
})

module.exports = app;