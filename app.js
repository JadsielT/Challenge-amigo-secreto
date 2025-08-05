// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let lista_amigos = [];
const lista = document.getElementById('listaAmigos');

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.getElementById(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
//funcion para limpiar la caja
function limpiarCaja(){
    document.querySelector('#amigo').value = '';
}
//funcion para revisar que solamente haya letras en el string
function revisar_letras(cadena){
    let longitud = cadena.length;
    for(var i=0;i<=longitud;i++){
        if(cadena.charCodeAt(i) < 97 || cadena.charCodeAt(i) >122 ){ 
           return false; 
        }
    }
    return true
}

function agregarAmigo(){
    let amigo_nuevo =document.getElementById("amigo").value.toLowerCase();
    if (revisar_letras(amigo_nuevo)==false){
        alert("Por favor , escriba un nombre valido");
    }  
    else if(amigo_nuevo == ''){
        alert("Por favor , escriba un nombre valido");
    }
    else if(lista_amigos.includes(amigo_nuevo)){
        alert("este nombre ya esta en la lista ");
    }
    else{
    lista_amigos.push(amigo_nuevo);
    }
    limpiarCaja();
    //console.log(lista_amigos);
    asignarTextoElemento("listaAmigos"," ");
    for(var i=0;i<=lista_amigos.length;i++){
        const nuevoLi = document.createElement('li');
        nuevoLi.textContent =lista_amigos[i];
        lista.appendChild(nuevoLi);
        }

}

function sortearAmigo(){
    let longitud = lista_amigos.length;
    if (longitud<=0){
        alert("lista vacia");
    }
    else{
    let numero =Math.floor(Math.random()*longitud);
    asignarTextoElemento("listaAmigos", `El amigo secreto sorteado es : ${lista_amigos[numero]}`);
    }
    
}