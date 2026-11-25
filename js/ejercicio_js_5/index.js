/* variables sin crear objetos */

var nombrePersona1 = "Terminatorrrrr";
var edadPersona1 = 20;
var generoPersona1 = "Masculino";

var nombrePersona2 = "fulanito";
var edadPersona2 = 65;
var generoPersona2 = "femenino";

console.log('Persona 1 nombre (nombrePersona1) :' + nombrePersona1);
console.log('Persona 2 nombre (nombrePersona2) :' + nombrePersona2);

console.log('Persona 1 genero (generoPersona1) :' + generoPersona1);
console.log('Persona 2 genero (generoPersona2) :' + generoPersona2);

var persona1 ={
    nombre: "fulanito",
    edad: 69,
    genero:'femenino',
    coloresFavoritos: ['amarillo','azul','morado']
}

var persona2 ={
    nombre: "fulanito2",
    edad: 12,
    genero:'masculino',
    coloresFavoritos: []
}

console.log('objeto persona1 (nombre): ' + persona1.nombre);
console.log('objeto persona2 (nombre): ' + persona2.nombre);

console.log('objeto persona1 (coloresFavoritos): ' + persona1.coloresFavoritos);
console.log( persona1.coloresFavoritos);
console.log('objeto persona2 (coloresFavoritos): ' + persona2.coloresFavoritos);
console.log( persona2.coloresFavoritos);
/*
//Variable de tipo string
var gatoNombre = 'Michi';
//variable tipo string 
var nombreCarro = 'Ferrari';
//variable tipo numerica 
var numero = 16;
//variable tipo booleana
var estaLloviendo = true;
//var tipo array que guarde numeros
var numero = [12,15,14];
//variable de tipo array(lista) que guarde strings (texto)
var paisesAsia = ['japon', 'china'];
//variable de tipo array de objetos que aguarde canciones
var cancionesEnglish = [
    {
        nombre: "cancio1",
        genero: 'rock',
        duracion:3
    },
    {
        nombre:'cancion2',
        genero:'metal',
        duracion: 5
    }
];

console.log((cancionesEnglis[1]).genero);
*/