// Funcion principal que inicia el calculo

function iniciarPrograma() {

  alert("bienvenido al programa de calculo de figuras Planas");

  let figura = prompt(
    "Seleccione una figura: triangulo, rectangulo, cuadrado, circulo"
  ).toLowerCase();
  let operacion = prompt(
    "¿Que desea calcular? Escriba area o perimetro?"
  ).toLowerCase();

  //Validacion de operacion
  if (operacion !== "area" && operacion !== "perimetro") {
    alert("Opcion de operacion no valida.");
    return;
  }

  //Estructura de control multiple para cada figura
  if (figura == "triangulo") {
    calcularTriangulo(operacion);
  } else if (figura === "rectangulo") {
    calcularRectangulo(operacion);
  } else if (figura === "cuadrado") {
    calcularCuadrado(operacion);
  } else if (figura === "circulo") {
    calcularCirculo(operacion);
  } else {
    alert("Figura no reconocida.");
  }
}

//Funcion para Triangulo
function calcularTriangulo(operacion) {
  if (operacion === "area") {
    let base = parseFloat(prompt("Ingrese la base del triangulo:"));
    let altura = parseFloat(prompt("Ingese la altura del triangulo:"));
    if (validarEntrada(base) && validarEntrada(altura)) {
      let area = (base * altura) / 2;
      alert("Area del triangulo: " + area.toFixed(2));
    } else {
      alert("Datos invalidos.");
    }
  } else {
    let a = parseFloat(prompt("Ingrese el lado a: "));
    let b = parseFloat(prompt("ingrese el lado b:"));
    let c = parseFloat(prompt("Ingrese el lado c: "));
    if (validarEntrada(a) && validarEntrada(b) && validarEntrada(c)) {
      let perimetro = a + b + c;
      alert("Perimetro del triangulo: " + perimetro.toFixed(2));
    } else {
      alert("Datos Invalidos.");
    }
  }
}

// Funcion para el Rectangulo
function calcularRectangulo(operacion) {
  let base = parseFloat(prompt("Ingrese la base del rectangulo: "));
  let altura = parseFloat(prompt("Ingrese la altura del rectangulo: "));
  if (validarEntrada(base) && validarEntrada(altura)) {
    if (operacion === "area") {
      let area = base * altura;
      alert("Area del rectangulo: " + area.toFixed(2));
    } else {
      let perimetro = 2 * (base + altura);
      alert("Perimetro del rectangulo: " + perimetro.toFixed(2));
    }
  } else {
    alert("Datos Invalidos");
  }
}

//funcion para el cuadrado

function calcularCuadrado(operacion) {
  let lado = parseFloat(prompt("Ingres el lado del cuadrado: "));
  if (validarEntrada(lado)) {
    if (operacion === "area") {
      let area = lado * lado;
      alert("Area del Cuadrado: " + area.toFixed(2));
    } else {
      let perimetro = 4 * lado;
      alert("Perimetro del cuadrado: " + perimetro.toFixed(2));
    }
  } else {
    alert("Dato invalido");
  }
}

// Función para el círculo
function calcularCirculo(operacion) {
  let radio = parseFloat(prompt("Ingrese el radio del círculo:"));

  if (validarEntrada(radio)) {
    if (operacion === "area") {
      let area = Math.PI * Math.pow(radio, 2);
      alert("Área del círculo: " + area.toFixed(2));
    } else {
      let perimetro = 2 * Math.PI * radio;
      alert("Perímetro del círculo: " + perimetro.toFixed(2));
    }
  } else {
    alert("Dato inválido.");
  }
}

// funcion para validar que los datos sean numeros validos y positivos
function validarEntrada(valor) {
  return !isNaN(valor) && valor > 0;
}

// Ejecutar el programa
iniciarPrograma();
