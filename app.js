/*
aula 1 : interactuar con HTML
aula 2 : Funciones
aula 3 : Reiniciar el Juego
aula 4 : ARRY o listas
aula 5 : Puiblicando el Proyecto
*/



/* ANTES DE REDUCIR CON UNA FUNCION
let parrafo = document.querySelector("p");
parrafo.innerHTML = "indica un numero del 1 al 10";

let titulo = document.querySelector("h1");
titulo.innerHTML= "Juego del numero Secreto"; */

let numSecreto = 0;
let listaNumSorteados = [];
let numMax = 10;
let c = 0; //contador de intentos



function asignarTextoElemento(elemento,texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto ;
    return;
 }



function condicionesIniciales() {
   asignarTextoElemento("h1","Juego del numero Secreto");
   asignarTextoElemento("p",`indica un numero del 1 al ${numMax} `);
   numSecreto =generarNumeroSecreto(); //aqui generara,pero iniciara en 0
   c=1; //iniciara en 0,pero aqui lo pondra en 1
}

function verificarIntento() {
    
    
      
      let numeroUsuario = parseInt (document.getElementById("valorUsuario").value);
      //Usuario Si acerto el Numero
      if (numSecreto === numeroUsuario) {
         asignarTextoElemento("p",`Acertaste en el numero en ${c} ${c == 1 ? "vez":"veces"}`);
         document.getElementById("reiniciar").removeAttribute("disabled");
      }
      else{
         //Usuario NO acerto el numero
         if (numSecreto > numeroUsuario) {  asignarTextoElemento("p","el Numero Secreto es Mayor"); }
         else {  asignarTextoElemento("p","El Numero Secreto es Menor ");}
         c++;
         limpiarCaja();
      }  
      p++;
      return;
     
}
function limpiarCaja() {
 //Se puede usar el querySelector para Id,solo q se debe poner .value="";en getElementById solo .value
   document.querySelector("#valorUsuario").value = "";
}

function reiniciarJuego() {
   //Limpiar Caja
   limpiarCaja();
   // 2)Indicar los mensajeIniciales:Juego n secreto, indica 1 al 10
   //tmb reiniciar los numeros secretos y reiniciar los intentos en este caso esta con la variable c
   //esto 2 ultimos podemos hacerlo llamando a la funcionCondicionesIniciales
   condicionesIniciales();
   //Desabilitar el boton de: NUEVO JUEGO
   document.querySelector("#reiniciar").setAttribute("disabled","true");
}

function generarNumeroSecreto() {
   let numGenerado = Math.floor(Math.random()*numMax)+1;
   console.log(numGenerado);
   //si ya sorteamos todos los numeros
   if (listaNumSorteados.length == numMax) {
      asignarTextoElemento("p","ya se sortearon todos los numeros posibles");
   }
   else{
            if(listaNumSorteados.includes(numGenerado)){
            //llama de nuevo a la funcionde generarNumSecreto mientras en el If se compara si la lista ya tiene el numero.
            //pero hay un fallo recursivo,llega al limite y comienza a bloquearse.
            return generarNumeroSecreto();
            }
            else{
               // asi guarfa el numero generado en una lista y devuelve el numero generado
               listaNumSorteados.push(numGenerado);
               return numGenerado;
            }
  }

}

condicionesIniciales();


