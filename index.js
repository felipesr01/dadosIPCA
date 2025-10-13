import {express} from 'express'
import historicoInflacao from "./dados/dados.js"

const app = express()

const data = new Date()

app.get('/historicoIPCA', (req, res) => {
    if(historicoInflacao){
        res.json(historicoInflacao)
    }
    else{
        res.status(404).json("Não foi possivel encontrar")
    }

})

app.listen(8080, () => {
    console.log(`Servidor iniciado na porta: 8080 as ${data}`)
})