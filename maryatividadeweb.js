const express = require('express');
const app = express();


app.use(express.json());


app.get('/', (req, res) => {
    res.send('Teste');
});


app.post('/teste', (req, res) => {
    res.send('Teste2');
});


app.get('/teste', (req, res) => {
    res.send('Teste3');
});


const estudantes = [
    { id: 1, nome: "Jonnas", idade: 16 },
    { id: 2, nome: "Pedro", idade: 18 },
    { id: 3, nome: "Mary", idade: 16 },
    { id: 4, nome: "Stephan", idade: 16 },
    { id: 5, nome: "Lucas", idade: 23 },
    { id: 6, nome: "Amanda", idade: 20 }
];


app.get('/estudante/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const estudante = estudantes.find(e => e.id === id);

    if (estudante) {
        res.send(`Nome: ${estudante.nome}, Idade: ${estudante.idade}`);
    } else {
        res.status(404).send("Estudante não encontrado");
    }
});


app.listen(3005, () => {
    console.log('Servidor em execução: http://localhost:3005');
});
