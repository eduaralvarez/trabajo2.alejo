type Unidad = "cm" | "m" | "km" | "in" | "ft";

function convertirUnidad(valor: number, desde: Unidad, hacia: Unidad): number {
  const factores: Record<Unidad, number> = {
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,
    ft: 0.3048
  };

  if (valor < 0) throw new Error("El valor no puede ser negativo.");
  if (!(desde in factores) || !(hacia in factores)) throw new Error("Unidad no válida.");

  const enMetros = valor * factores[desde];
  return enMetros / factores[hacia];
}

console.log(convertirUnidad(100, "cm", "m"));
console.log(convertirUnidad(2, "km", "m"));
console.log(convertirUnidad(10, "ft", "in"));
console.log(convertirUnidad(50, "m", "ft"));
