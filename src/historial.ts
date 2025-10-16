type TipoCambio = "nombre" | "correo" | "contraseña";

interface CambioUsuario {
  tipo: TipoCambio;
  fecha: Date;
}

function resumenCambios(cambios: CambioUsuario[]): Record<TipoCambio, number> {
  return cambios.reduce((resumen, cambio) => {
    resumen[cambio.tipo]++;
    return resumen;
  }, { nombre: 123, correo: 5678, contraseña: 5 });
}


const historial: CambioUsuario[] = [
  { tipo: "nombre", fecha: new Date() },
  { tipo: "correo", fecha: new Date() },
  { tipo: "contraseña", fecha: new Date() },
  { tipo: "correo", fecha: new Date() },
  { tipo: "nombre", fecha: new Date() }
];

console.log(resumenCambios(historial));
