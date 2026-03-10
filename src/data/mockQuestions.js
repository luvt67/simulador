// Generador de 80 preguntas de examen basadas en el temario de UNSAAC (Con fórmulas y gráficos)

const MOCK_QUESTIONS = [
  {
    id: 1,
    subject: "Álgebra",
    topic: "Ecuaciones e inecuaciones",
    text: "Resuelve la siguiente inecuación cuadrática y determine el conjunto solución:",
    math: "x^2 - 5x + 6 \\ge 0",
    options: [
      { key: 'A', text: "x \\in (-\\infty, 2] \\cup [3, +\\infty)", isMath: true },
      { key: 'B', text: "x \\in [2, 3]", isMath: true },
      { key: 'C', text: "x \\in (-\\infty, -3] \\cup [-2, +\\infty)", isMath: true },
      { key: 'D', text: "x \\in \\langle 2, 3 \\rangle", isMath: true },
      { key: 'E', text: "x \\in \\mathbb{R}", isMath: true }
    ],
    correctAnswer: 'A'
  },
  {
    id: 2,
    subject: "Física",
    topic: "Cinemática",
    text: "Un proyectil es lanzado con una velocidad inicial $v_0$ formando un ángulo $\\theta$ con la horizontal. Determine la expresión para el alcance máximo horizontal $R$, despreciando la resistencia del aire.",
    math: "v_0 = 50 m/s, \\quad \\theta = 45^\\circ, \\quad g = 10 m/s^2",
    options: [
      { key: 'A', text: "R = \\frac{v_0^2 \\sin(2\\theta)}{g}", isMath: true },
      { key: 'B', text: "R = \\frac{v_0^2 \\sin^2(\\theta)}{2g}", isMath: true },
      { key: 'C', text: "R = 250 m", isMath: false },
      { key: 'D', text: "R = \\frac{v_0 \\sin(2\\theta)}{g}", isMath: true },
      { key: 'E', text: "Ambas A y C son correctas", isMath: false }
    ],
    correctAnswer: 'E'
  },
  {
    id: 3,
    subject: "Geometría y Trigonometría",
    topic: "Identidades trigonométricas",
    text: "Simplifique la siguiente expresión trigonométrica:",
    math: "E = \\frac{\\sin x + \\sin 3x}{\\cos x + \\cos 3x}",
    options: [
      { key: 'A', text: "\\tan x", isMath: true },
      { key: 'B', text: "\\cot x", isMath: true },
      { key: 'C', text: "\\tan 2x", isMath: true },
      { key: 'D', text: "\\sin 2x", isMath: true },
      { key: 'E', text: "\\cos 2x", isMath: true }
    ],
    correctAnswer: 'C'
  },
  {
    id: 4,
    subject: "Historia",
    topic: "Historia del Perú: Incas",
    text: "¿Cuál fue el principal mecanismo de reciprocidad y redistribución laboral en el Imperio Incaico que permitía la construcción de grandes obras de infraestructura estatal como los caminos (Qhapaq Ñan)?",
    options: [
      { key: 'A', text: "El Ayni", isMath: false },
      { key: 'B', text: "La Minka", isMath: false },
      { key: 'C', text: "La Mita", isMath: false },
      { key: 'D', text: "El Chaco", isMath: false },
      { key: 'E', text: "La Chunka", isMath: false }
    ],
    correctAnswer: 'C'
  },
  {
    id: 5,
    subject: "Física",
    topic: "Dinámica",
    text: "Considere el siguiente sistema donde dos masas $m_1 = 3kg$ y $m_2 = 2kg$ están conectadas por una cuerda ideal pasando por una polea sin fricción. Calcule la aceleración del sistema. ($g = 10 m/s^2$)",
    // Mocking an image placeholder using a generic utility image 
    image: "https://via.placeholder.com/400x200/0f172a/3b82f6?text=Diagrama+de+Cuerpo+Libre+(m1+y+m2)",
    options: [
      { key: 'A', text: "1 m/s^2", isMath: true },
      { key: 'B', text: "2 m/s^2", isMath: true },
      { key: 'C', text: "3 m/s^2", isMath: true },
      { key: 'D', text: "4 m/s^2", isMath: true },
      { key: 'E', text: "5 m/s^2", isMath: true }
    ],
    correctAnswer: 'B'
  }
];

// Generar el resto de preguntas genéricas hasta llegar a 80 para el simulador
const generateRemaining = (startId, total) => {
  const genericQuestions = [];
  const subjects = ["Química", "Biología", "Competencia Lingüística", "Geografía", "Economía", "Filosofía y Lógica", "Educación Cívica"];
  
  for (let i = startId; i <= total; i++) {
    const sub = subjects[i % subjects.length];
    genericQuestions.push({
      id: i,
      subject: sub,
      topic: "Tema General de " + sub,
      text: `Pregunta de simulacro número ${i}. Seleccione la alternativa que mejor defina el concepto evaluado en este ítem según el prospecto de la UNSAAC.`,
      options: [
        { key: 'A', text: `Primera premisa analítica`, isMath: false },
        { key: 'B', text: `Segunda premisa descriptiva`, isMath: false },
        { key: 'C', text: `Tercera premisa distractora`, isMath: false },
        { key: 'D', text: `Cuarta premisa sintetizadora`, isMath: false },
        { key: 'E', text: `Quinta premisa concluyente`, isMath: false }
      ],
      correctAnswer: 'A'
    });
  }
  return genericQuestions;
};

export const QUESTIONS = [...MOCK_QUESTIONS, ...generateRemaining(6, 80)];
