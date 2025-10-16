type NotificacionEmail = {
  tipo: "email";
  destinatario: string;
  asunto: string;
  mensaje: string;
};

type NotificacionSMS = {
  tipo: "sms";
  numero: string;
  contenido: string;
};

type NotificacionPush = {
  tipo: "push";
  dispositivoId: string;
  titulo: string;
  cuerpo: string;
};

type Notificacion = NotificacionEmail | NotificacionSMS | NotificacionPush;


function enviarNotificacion(notificacion: Notificacion) {
  switch (notificacion.tipo) {
    case "email":
      console.log(`Enviando email a ${notificacion.destinatario}`);
      console.log(`Asunto: ${notificacion.asunto}`);
      console.log(`Mensaje: ${notificacion.mensaje}`);
      break;

    case "sms":
      console.log(` Enviando SMS al número ${notificacion.numero}`);
      console.log(`Contenido: ${notificacion.contenido}`);
      break;

    case "push":
      console.log(` Enviando notificación push al dispositivo ${notificacion.dispositivoId}`);
      console.log(`Título: ${notificacion.titulo}`);
      console.log(`Cuerpo: ${notificacion.cuerpo}`);
      break;
  }
}


const email: NotificacionEmail = {
  tipo: "email",
  destinatario: "andresfilipino12@gmail.com",
  asunto: "Bienvenido",
  mensaje: "Gracias por registrarte en nuestra plataforma.",
};

const sms: NotificacionSMS = {
  tipo: "sms",
  numero: "+573001112233",
  contenido: "Tu código de verificación es 7890.",
};

const push: NotificacionPush = {
  tipo: "push",
  dispositivoId: "abcde123",
  titulo: "Nuevo mensaje!!!!",
  cuerpo: "Tienes una nueva notificación en tu bandeja.",
};


enviarNotificacion(email);
enviarNotificacion(sms);
enviarNotificacion(push);
