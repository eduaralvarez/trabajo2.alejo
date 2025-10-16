interface tarea{
    id:number;
    descripcion:String;
    completada:boolean;
    estado:"pendiente" |"en_progreso" | "finalizado";
}

function filtrartareas(tareas:tarea[]):tarea[]{
    return tareas.filter(
        (tarea)=>tarea.estado === "pendiente"||tarea.estado === "en_progreso"
    );
}

const listatareas:tarea[] = [
    {id:1,descripcion:"hacer la compra",completada:false,estado:"pendiente"},
    {id:2,descripcion:"Estudiar express",completada:true,estado:"finalizado"},
    {id:3,descripcion:"lavar loza",completada:false,estado:"en_progreso"}
];

const tareafiltrada = filtrartareas(listatareas);

console.log("tareas pendientes o en proceso");
console.log(tareafiltrada);