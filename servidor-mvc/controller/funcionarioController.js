const express = require('express');
const app = express.Router();
const funcionarios = require("../repository/funcionarioRepository.json")

app.get("/funcionarios", (req, res) => {
    res.json(funcionarios);
});

app.post("/funcionarios", (req, res) => {
    const { funcao, cpf } = req.body;
    const novoFuncionario = {
        id: funcionarios.length + 1,
        funcao,
        cpf
    };
    funcionarios.push(novoFuncionario);
    res.status(201).json(novoFuncionario);
});

app.put("/funcionarios/:id", (req, res) => {
    const { id } = req.params;
    const { funcao, cpf } = req.body;
    const funcionario = funcionarios.find(f => f.id === parseInt(id));
    if (funcionario) {
        funcionario.funcao = funcao;
        funcionario.cpf = cpf;
        res.json(funcionario);
    } else {
        res.status(404).json({ message: "Funcionário não encontrado" });
    }
});

app.delete("/funcionarios/:id", (req, res) => {
    const { id } = req.params;
    const index = funcionarios.findIndex(f => f.id === parseInt(id));
    if (index !== -1) {
        const funcionarioRemovido = funcionarios.splice(index, 1);
        res.json(funcionarioRemovido);
    } else {
        res.status(404).json({ message: "Funcionário não encontrado" });
    }
});
    

module.exports = app;