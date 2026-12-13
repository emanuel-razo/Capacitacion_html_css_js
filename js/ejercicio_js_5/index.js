/* variables sin crear objetos */

var nombrePersona1 = "Terminatorrrrr";
var edadPersona1 = 20;
var generoPersona1 = "Masculino";

var nombrePersona2 = "fulanito";
var edadPersona2 = 65;
var generoPersona2 = "femenino";

console.log("Persona 1 nombre (nombrePersona1) :" + nombrePersona1);
console.log("Persona 2 nombre (nombrePersona2) :" + nombrePersona2);

console.log("Persona 1 genero (generoPersona1) :" + generoPersona1);
console.log("Persona 2 genero (generoPersona2) :" + generoPersona2);

var persona1 = {
  nombre: "fulanito",
  edad: 69,
  genero: "femenino",
  coloresFavoritos: ["amarillo", "azul", "morado"],
};

var persona2 = {
  nombre: "fulanito2",
  edad: 12,
  genero: "masculino",
  coloresFavoritos: [],
};

console.log("objeto persona1 (nombre): " + persona1.nombre);
console.log("objeto persona2 (nombre): " + persona2.nombre);

console.log("objeto persona1 (coloresFavoritos): " + persona1.coloresFavoritos);
console.log(persona1.coloresFavoritos);
console.log("objeto persona2 (coloresFavoritos): " + persona2.coloresFavoritos);
console.log(persona2.coloresFavoritos);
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
console.log((cancionesEnglis[0]).duracion);

console.log(cancionesEnglis.lenght);//si se puede porq length es del array
console.log(cancionesEnglis.duracion);//no duracion no es atrubito del array
*/
console.log("*****Persona 1******");
console.log("Nombre: " + persona1.nombre);
console.log("Edad: " + persona1.edad);
console.log("Genero: " + persona1.genero);
console.log("Colores favoritos: ");
//console.log(persona1.coloresFavoritos);

if (persona1.coloresFavoritos.length > 0) {
  for (let i = 0; i < persona1.coloresFavoritos.length; i++) {
    let valorAccedido = persona1.coloresFavoritos[i];

    console.log(i + 1 + ".- " + valorAccedido);
  }
} else {
  console.log("No tiene colores favoritos");
}

console.log("*****persona 2*****");
console.log("Nombre: " + persona2.nombre);
console.log("Edad: " + persona2.edad);
console.log("Genero: " + persona2.genero);
console.log("Colores favoritos: ");
//console.log(persona2.coloresFavoritos);

if (persona2.coloresFavoritos.length > 0) {
  for (let i = 0; i < persona2.coloresFavoritos.length; i++) {
    let valorAccedido = persona2.coloresFavoritos[i];

    console.log(i + 1 + ".- " + valorAccedido);
  }
} else {
  console.log("No tiene colores favoritos");
}

function imprimirDatosPersona(persona, numero_persona) {
  console.log("*****persona " + numero_persona + "*****");
  console.log("Nombre: " + persona.nombre);
  console.log("Edad: " + persona.edad);
  console.log("Genero: " + persona.genero);
  console.log("Colores favoritos: ");
  //console.log(persona.coloresFavoritos);

  /*esto se comento porque se mejoro y se delego a otro metodo la imprecion de colores
  if (persona.coloresFavoritos.length > 0) {
    for (let i = 0; i < persona.coloresFavoritos.length; i++) {
      let valorAccedido = persona.coloresFavoritos[i];

      console.log(i + 1 + ".- " + valorAccedido);
    }
  } else {
    console.log("No tiene colores favoritos");
  }*/

  imprimirColoresFavoritos(persona.coloresFavoritos);
}

function imprimirColoresFavoritos(colores) {
  if (colores.length > 0) {
    for (let i = 0; i < colores.length; i++) {
      let valorAccedido = colores[i];

      console.log(i + 1 + ".- " + valorAccedido);
    }
  } else {
    console.log("No tiene colores favoritos");
  }
}

//Esta es otra forma de function
/*if(persona.coloresFavoritos.length == 0){
  console.log("esta persona no tiene colores favoritos");
  return; //el return es una indicacion para decir que termine ese flujo o lo interrumpa
}
for (let posicion = 0; posicion < persona.coloresFavoritos.length; posicion++){
  console.log((posicion+1)+".-"+persona. coloresFavoritos[posicion]);
}
*/
console.log(
  "*******imprimir los datos de las personas usando una funcion******",
);

imprimirDatosPersona(persona1, 1);
imprimirDatosPersona(persona2, 2);

//fin ejercicio de prueba

console.log(
  "**********un objeto tambien puede guardar una funcion, a eso se le llama metodo********",
);

/*
function presentarse(){
  return "Hola, me llamo" + this.nombre + "y tengo" + this.edad + "años";
};

//si la quiero usar pongo
presentarse();
*/

//this es el objeto que llama a la funcion, Aqui this es personal.
persona1.presentarse = function () {
  return "Hola, me llamo " + this.nombre + " y tengo " + this.edad + " años";
};

console.log(persona1.presentarse());
//console.log(persona2.presentarse());// si un objeto no tiene definido el metodo da un error

/******
 Ejemplo de actividad con objetos
 sumar precio de articulos de super
 */
/*
VARIABLES de un objeto de tipo articulo super
nombre
marca
precio
tamaño
*/

var papasFlamingHot = {
  nombre: "PAPAS FLAMING HOT",
  marca: "SABRITAS",
  precio: 19.5,
  tamaño: "200gr",
};

var refresco1 = {
  nombre: "PEPSI",
  marca: "PEPSI CO",
  precio: 35.67,
  tamaño: "600ml",
};

/*
//ejemplo suma simple
var numero1 = 898688;
var numero2 = 6;

var sumatorias= numero1 + numero2;
*/

//console.log (17.50 + 22.10);
//ejemplo suma con los valores de atributo precio de cada objeto
console.log(
  "La suma de tus productos es igual a: ",
  papasFlamingHot.precio + refresco1.precio,
);

//*********************************/

var personas = [
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito1",
    edad: 38,
    genero: "femenino",
  },
  {
    nombre: "fulanito2",
    edad: 47,
    genero: "masculino",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito4",
    edad: 89,
    genero: "no definido",
  },
  {
    nombre: "fulanito4",
    edad: 67,
    genero: "no definido",
  },
];

console.log(personas.length);

