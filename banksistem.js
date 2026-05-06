const banco = {
    contas:{
        "1": {proprietario: "Nome", saldo: 112},
        "2": {proprietario: "Nome", saldo: 112},
        "3": {proprietario: "Nome", saldo: 112},
    },
    historico: [],
}

function copiaBanco(banco){
    return{
        contas: {...banco.contas},
        historico: [...banco.historico]
    }
}

const contaExiste = (banco, numeroConta) => numeroConta in banco.contas;

function criarConta(banco,  numeroConta, proprietario){
    let temConta = contaExiste(banco, numeroConta)

    if(temConta){
        return { banco, erro: "Ja existe a conta no banco" }
    }


    const novoRegistro = copiaBanco(banco)
    novoRegistro.contas[numeroConta] = {proprietario, saldo: 0}

    return{
    banco: novoRegistro,
    erro: null
}

function listarContas(banco){
    const lista = []

    for(const numeroConta in banco.contas){
        const contasDoBanco =banco.contas[numeroConta]
        lista.push({
            numeroConta: numeroConta,
            proprietario: contasDoBanco.proprietario,
            saldo: contasDoBanco.saldo

            })

    }
}
 
}

console .log(criarConta (banco, "101", "Mingo"))
console .log(criarConta (banco, "102", "Joao"))
console .log(criarConta (banco, "103", "Miguel"))