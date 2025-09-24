const inputAmigo = document.getElementById("amigo");
const listaDeAmigos = [];
const listado = document.getElementById("listaAmigos");
const resultado = document.getElementById("resultado");

function agregarAmigo() {
  listaDeAmigos.push(inputAmigo.value);
  listado.innerHTML += `<li>${inputAmigo.value}</li>`;
}

function sortearAmigo() {
  const random = Math.floor(Math.random() * listaDeAmigos.length);
  const amigoSecreto = listaDeAmigos[random];
  resultado.innerHTML = `<li>${amigoSecreto}</li>`;
}
