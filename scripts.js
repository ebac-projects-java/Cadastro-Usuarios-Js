const formulario = document.getElementById("formulario");
const cep = document.getElementById("cep");

window.addEventListener("load", carregarDados);

cep.addEventListener("blur", buscarCEP);

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    salvarDados();

    alert("Dados salvos com sucesso!");

});

async function buscarCEP(){

    const valorCEP = cep.value.trim();

    if(valorCEP.length !== 8){
        return;
    }

    try{

        const resposta = await fetch(`https://viacep.com.br/ws/${valorCEP}/json/`);

        const endereco = await resposta.json();

        if(endereco.erro){
            alert("CEP não encontrado.");
            return;
        }

        document.getElementById("logradouro").value = endereco.logradouro;
        document.getElementById("bairro").value = endereco.bairro;
        document.getElementById("cidade").value = endereco.localidade;
        document.getElementById("estado").value = endereco.uf;

    }catch(error){

        alert("Erro ao consultar o CEP.");

    }

}

function salvarDados(){

    const usuario = {

        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        cep: document.getElementById("cep").value,
        logradouro: document.getElementById("logradouro").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value

    };

    localStorage.setItem("usuario", JSON.stringify(usuario));

}

function carregarDados(){

    const dados = localStorage.getItem("usuario");

    if(!dados){
        return;
    }

    const usuario = JSON.parse(dados);

    document.getElementById("nome").value = usuario.nome;
    document.getElementById("email").value = usuario.email;
    document.getElementById("cep").value = usuario.cep;
    document.getElementById("logradouro").value = usuario.logradouro;
    document.getElementById("bairro").value = usuario.bairro;
    document.getElementById("cidade").value = usuario.cidade;
    document.getElementById("estado").value = usuario.estado;

}