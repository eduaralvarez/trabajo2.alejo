
interface CampoFormulario {
  nombre: string;
  tipo: "texto" | "numero" | "email";
  valor: string | number;
}


function validarCampos(campos: CampoFormulario[]): string[] {
  const camposInvalidos: string[] = [];

  for (const campo of campos) {
    const { nombre, tipo, valor } = campo;

    switch (tipo) {
      case "texto":
     
        if (typeof valor !== "string" || valor.trim() === "") {
          camposInvalidos.push(nombre);
        }
        break;

      case "numero":
  
        if (typeof valor !== "number" || isNaN(valor)) {
          camposInvalidos.push(nombre);
        }
        break;

      case "email":
 
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (typeof valor !== "string" || !emailRegex.test(valor)) {
          camposInvalidos.push(nombre);
        }
        break;
    }
  }

  return camposInvalidos;
}

// Ejemplo de uso
const campos: CampoFormulario[] = [
  { nombre: "nombre", tipo: "texto", valor: "Eduar" },
  { nombre: "edad", tipo: "numero", valor: 25 },
  { nombre: "correo", tipo: "email", valor: "correo@invalido" },
  { nombre: "apellido", tipo: "texto", valor: "" },
];

const resultados = validarCampos(campos);
console.log("Campos inválidos:", resultados);
