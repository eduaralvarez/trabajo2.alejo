interface Usuario {
  nombre: string;
  edad: number;
  activo: boolean;
  rol: "admin" | "editor" | "visitante";
}

function filtrarUsuarios(usuarios: Usuario[]): Usuario[] {
  return usuarios.filter(
    (u) => u.edad >= 18 && u.activo && u.rol !== "visitante"
  );
}


const listaUsuarios: Usuario[] = [
  { nombre: "Ana", edad: 25, activo: true, rol: "admin" },
  { nombre: "Luis", edad: 17, activo: true, rol: "editor" },
  { nombre: "María", edad: 30, activo: false, rol: "editor" },
  { nombre: "Carlos", edad: 22, activo: true, rol: "visitante" },
];

console.log(filtrarUsuarios(listaUsuarios));

