const preguntas = [
  {
    texto: "¿Pregunta 1 personalizada?",
    opciones: ["Opción 1", "Opción 2", "Opción 3"],
    correcta: 1
  },
  {
    texto: "¿Pregunta 2 personalizada?",
    opciones: ["Opción 1", "Opción 2", "Opción 3"],
    correcta: 0
  },
  
];

let indice = 0;
let correctas = 0;

function mostrarPregunta() {
  const p = preguntas[indice];
  document.getElementById("pregunta").innerText = p.texto;
  const opciones = document.getElementById("opciones");
  opciones.innerHTML = "";
  p.opciones.forEach((opcion, i) => {
    const li = document.createElement("li");
    li.innerText = opcion;
    li.onclick = () => {
      if (i === p.correcta) correctas++;
      siguientePregunta();
    };
    opciones.appendChild(li);
  });
}

function siguientePregunta() {
  indice++;
  if (indice < preguntas.length) {
    mostrarPregunta();
  } else {
    alert("Simulación finalizada. Aciertos: " + correctas);
    window.location.href = "menu.html";
  }
}

mostrarPregunta();
