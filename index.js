import express from "express"
import { buscarColecao, filtraIpcaAno, buscarIpcaID } from "./servico/servico.js"

const app = express()

const data = new Date()

//buscar ipca por ano

app.get('/historicoIPCA', (req, res) => {
    const ano = req.query.ano
    const anoIPCA = parseInt(ano)
    const resultado = anoIPCA? filtraIpcaAno(anoIPCA) : buscarColecao()

    if(anoIPCA && (isNaN(anoIPCA) || anoIPCA < 2015 || anoIPCA > 2023)) {
        res.status(400).send({erro: "Inserir ano entre 2015 e 2023"})
    }
    else {
        res.json(resultado)
    }
})

//buscar ipca por id

app.get('/historicoIPCA/:idIPCA', (req, res) => {
    const idIPCA = parseInt((req.params.idIPCA))
    const IPCA = buscarIpcaID(idIPCA)

    if(IPCA) {
        res.json(IPCA)
    }
    else if(isNaN(idIPCA)) {
        res.status(404).send({erro: "Dado Invalido"})
    }
    else {
        res.status(404).send({erro: "IPCA nao encontrado"})
    }
})

app.listen(8080, () => {
    console.log(`Servidor iniciado na porta: 8080 as ${data}`)
})