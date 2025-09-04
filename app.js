
let listaAtualizada = [];

function adicionarAmigo() {

    limparResultado();

    let nomeDigitado = document.querySelector ('#amigo');
    let nome = nomeDigitado.value;

    if (nome == ''){    
        alert('Adicione um nome válido para sorteio!');
        return;
    }

    listaAtualizada.push(nome);

    let listaDeAmigos = document.querySelector('#listaAmigos');
    let linhaAmigos = document.createElement('li');
    linhaAmigos.textContent = nome;
    listaDeAmigos.appendChild(linhaAmigos);

    limparCampo(nomeDigitado); 
}

function sortearAmigo(){

    if (listaAtualizada == ''){    
        limparResultado();
        alert('Adicione os amigos para sortear!');
        return;
    }

    let numeroSorteado = parseInt(Math.random() * (listaAtualizada.length));
    limparCampoLista(listaAtualizada);

    let amigoSorteado = listaAtualizada [numeroSorteado];
    let resultadoNome = document.getElementById ('resultado');
    resultadoNome.textContent = `O amigo secreto sorteado é: ${amigoSorteado}`;
    
    limparCampoLista();
    listaAtualizada = [];
}

function limparCampoLista() {
    input = document.querySelector ('#listaAmigos');
    input.innerHTML = ''; 
}

function limparResultado(){
    input = document.getElementById ('resultado');
    input.innerHTML = '';
}  

function limparCampo() {
    input = document.querySelector ('#amigo');
    input.value = '';
}