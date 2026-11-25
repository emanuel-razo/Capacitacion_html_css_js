function onClickButtonPrueba() { //funcion para cuando se da clic al boton
    alert("! Le diste clic al boton ¡");
    console.log("! Le diste clic al boton ¡");
}

// let continuarFlujo = false;
let continuarFlujo = confirm("Di si quieres continuar con el flujo");

if (continuarFlujo){
    console.log("EL usuario si desa continuar");
}  else {
    console.log("El usuario no desea continuar");
}



// cambie el html de un elemento de <p> ol el QUE SEA
console.log(document);
console.log(document.getElementById('parrafo_1_js_asasdsdd')); // si no existe el elmento es null
console.log(document.getElementById('parrafo_1_js'));

//(3*1)-4
//(document.getElementById('parrafo_1_js')).innerHTML = "Este es el nuevo texto"
(document.getElementById('parrafo_1_js')).innerHTML = '<span style="font-weight: bold;">Este es el nuevo texto de este parrafo despus de pulsar el boton</span>'


function onCambiarImagen(){
    console.log('Si entra al metodo onCambiarImagen');//Si entra
(document.getElementById('img_prueba')).src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6Ok371gOm4QdiMBRJpA7fZsET_oWT5AQ1d_NqIbTJBhertHJYXFW04AU&s=10"
}

function onCambiarColor() {
    console.log ("Si entra a onCambirColor()");

    var arrayColores = ['red','bleu','yellow','orange','green','black','purple'];
    console.log("Lista de arrayColores: ", arrayColores);

    var colorElegido = arrayColores[0];//necesitamos que la posicion sea aleatoria, aqui aun no es 
    console.log("El color elegido es: ", colorElegido);
//establecer una posicion aleatoria con todo lo siguiente
    var numeroAleatorioMenorQueUno = Math.random();
    console.log (numeroAleatorioMenorQueUno); //numeros aleatorios entre el cero y uno

    var numeroAleatorioPosicion = numeroAleatorioMenorQueUno * (arrayColores.length - 1);
    console.log ("NumeroAleatorioPosiscion: ", numeroAleatorioPosicion);

    var numeroAleatorioSinDecimales = Math.floor(numeroAleatorioPosicion);// por fin ya tenemos la posiscion aleatoria 
    console.log ("numeroAleatorioSinDecimal: ", numeroAleatorioSinDecimales);

    var posicion = numeroAleatorioSinDecimales;
    console.log("Posicion: ", posicion);

    var colorElegidoAleatorio = arrayColores[posicion];
    console.log("ColorElegidoAleatorio: ", colorElegidoAleatorio);

    //(document.getElementById("div_color_prueba")).innerHTML;
    //(document.getElementById("div_color_prueba")).src;
    //(document.getElementById("div_color_prueba")).style.backgroundColor = 'blue';
    (document.getElementById("div_color_prueba")).style.backgroundColor = colorElegidoAleatorio;
    (document.getElementById("div_color_prueba")).style.width = "400px";
}

function onCambiarColorHex() {
    console.log("***********onCambiarColorHex()")

    var numeroAleatorio = Math.random();
    console.log("numeroAleatorio: ", numeroAleatorio);

    var numeroAleatorioFinal = numeroAleatorio * 16777215;
    console.log ("numeroAleatorioFinal: ", numeroAleatorioFinal);

    var parteEnteraNumeroAleatorioFinal = Math.floor(numeroAleatorioFinal);
    console.log("parteEnteraNumeroAleatorioFinal: ", parteEnteraNumeroAleatorioFinal);

    var colorAleatorioHexadecima = parteEnteraNumeroAleatorioFinal.toString(16);
    console.log("colorAleatorioHexadecima: ", colorAleatorioHexadecima);

    document.getElementById('div_color_hex_prueba').style.backgroundColor = "#" + colorAleatorioHexadecima;
}

/* inicio de explicacion de objetos */
var arrayVacio = [];
console.log(arrayVacio);//al imprimir un array el console.log dice que es un array

console.log(arrayVacio.length);
//*******Explicacion de guardar en variables o objetos */
var nombrePersonal = "Miguel";
var edadPersonal = 20;

console.log ("Persona 1 nombre (nombrePersonal) : " + nombrePersonal);

var persona1 = {
    //nombreAtributo: valorAtributo
    nombre: 'Miguel',
    edad: 20
}

console.log (persona1); //Al imprimir un objeto el console.log dice que es object
//console.log('Persona1 objeto (persona1):' + persona1);



/* 
//se pueden guardar datos por separado en variables separadas
var nombrePersonal = 'miguel';
var edadPersonal = 20;

var nombrePersona2 = 'fulanito';
var edadPersona2 = 65;

var nombrePersona20 = 'fulanito20';
var edadPersona20 = 24;

console.log ("persona 1 nombre (nombrePersona1) : " + nombrePersona1);
console.log ("persona 2 nombre (nombrePersona2) : " + nombrePersona2);

//pero es mas optimo almacenar los datos en objetos y despues acceder a esa informacion
var persona1 = {
//nombreatributo/ valoratributo
nombre:"miguel"
edad: 20
}

var persona2 = {
//nombreatributo/ valoratributo
nombre:"fulanito"
edad: 22
}

console.log ("persona 1 nombre (persona1.nombre) : " + persona1.nombre);
console.log ("persona 2 nombre (persona2.persona1) : " + persona2.persona1);

var coche1 = {
color:"negro"
totalllantas: 4
}
console.log ("coche 1 total llantas (coche1.totalllantas) : " + coche1.totalllantas);


var universidad = {
nombre: tal
fechafundacion: jkjhjdfmgk
}
consoloe.log (universidad.nombre);*/