// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaTotalAmigos = [];

function agregarAmigo(){
    const nombreAmigo = document.getElementById("amigo");
    const amigon = nombreAmigo.value.trim();
    if (amigon === ""){
        alert("Por favor, ingresa un nombre valido.");
        return;
    } 

    listaTotalAmigos.push(amigon);
    mostrarAmigos();
    nombreAmigo.value = "";
    nombreAmigo.focus();

}

function mostrarAmigos(){
    const amigosHTML = document.getElementById("listaAmigos");
    amigosHTML.innerHTML = "";
    listaTotalAmigos.forEach(amiguito => {
        const li = document.createElement("li");
        li.textContent = amiguito;
        amigosHTML.appendChild(li);
    });
}
function sortearAmigo() {
    if (listaTotalAmigos.length === 0) {
        alert("La lista está vacía. Agrega nombres antes de sortear.");
        return;
    }
    const indiceAleatorio = Math.floor(Math.random() * listaTotalAmigos.length);
    const amigoSecreto = listaTotalAmigos[indiceAleatorio];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSecreto}</strong> 🎉</li>`;
}



