let amigos = []; 

function adicionarAmigo() {
  let nome = document.getElementById("amigo").value;

  if (nome.trim() === "") {
    alert("Por favor, insira um nome.");
  } else {
    amigos.push(nome);
    document.getElementById("amigo").value = ""; 

    mostrarAmigos(); 
  }
}

function mostrarAmigos() {
  let lista = document.getElementById("listaAmigos");

  lista.innerHTML = "";
  for (let i = 0; i < amigos.length; i++) {

    let item = document.createElement("li");
    item.textContent = amigos[i];

    lista.appendChild(item);
  }
}

function sortearAmigo() {
  let resultado = document.getElementById("resultado");
  let lista = document.getElementById("listaAmigos"); 

  if (amigos.length === 0) {
    resultado.innerHTML = "Nenhum amigo disponível para sortear.";
    return;
  }

  let indiceAleatorio = Math.floor(Math.random() * amigos.length);
  let amigoSorteado = amigos[indiceAleatorio];
  amigos.splice(indiceAleatorio, 1);
  lista.style.display = "none";
  resultado.innerHTML = `🎉 Seu amigo secreto é <strong>${amigoSorteado}</strong>!`;
}

