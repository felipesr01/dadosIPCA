import historicoInflacao from "../dados/dados.js"


function buscarColecao() {
    return historicoInflacao
}

function filtraIpcaAno(ano) {
    const anoIPCA = parseInt(ano)
    return historicoInflacao.filter(ipca => ipca.ano === anoIPCA)
}

function buscarIpcaID(id) {
    const idIPCA = parseInt(id)
    return historicoInflacao.find(ipca => ipca.id === idIPCA)
}

export {buscarColecao, filtraIpcaAno, buscarIpcaID}