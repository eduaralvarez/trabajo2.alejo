type Pago =
  | { metodo: "tarjeta"; numeroTarjeta: string; cvv: string }
  | { metodo: "transferencia"; banco: string; numeroCuenta: string }
  | { metodo: "efectivo" };

function validarPago(pago: Pago): boolean {
  switch (pago.metodo) {
    case "tarjeta":
      return !!pago.numeroTarjeta && !!pago.cvv;
    case "transferencia":
      return !!pago.banco && !!pago.numeroCuenta;
    case "efectivo":
      return true;
    default:
      return false;
  }
}

console.log(validarPago({ metodo: "tarjeta", numeroTarjeta: "123456789", cvv: "123" }));
console.log(validarPago({ metodo: "transferencia", banco: "Bancolombia", numeroCuenta: "987654321" }));
console.log(validarPago({ metodo: "efectivo" }));
