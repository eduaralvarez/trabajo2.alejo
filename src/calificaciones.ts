interface Calificacion {
  estudianteId: number;
  materia: string;
  categoria: "tareas" | "quices" | "examen";
  nota: number;
}

function promedioPorCategoria(calificaciones: Calificacion[], estudianteId: number): Record<string, number> {
  const filtradas = calificaciones.filter(c => c.estudianteId === estudianteId);
  const grupos: Record<string, number[]> = {};

  for (const c of filtradas) {
    if (!grupos[c.categoria]) grupos[c.categoria] = [];
    grupos[c.categoria].push(c.nota);
  }

  const promedios: Record<string, number> = {};
  for (const cat in grupos) {
    const notas = grupos[cat];
    promedios[cat] = notas.reduce((a, b) => a + b, 0) / notas.length;
  }

  return promedios;
}


const datos: Calificacion[] = [
  { estudianteId: 1, materia: "Matemáticas", categoria: "tareas", nota: 4.0 },
  { estudianteId: 1, materia: "Matemáticas", categoria: "quices", nota: 3.5 },
  { estudianteId: 1, materia: "Matemáticas", categoria: "tareas", nota: 5.0 },
  { estudianteId: 1, materia: "Matemáticas", categoria: "examen", nota: 4.2 },
  { estudianteId: 2, materia: "Ciencias", categoria: "tareas", nota: 3.0 }
];

console.log(promedioPorCategoria(datos, 1));

