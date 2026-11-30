const CLAVE = 'ia2-incidencias';
let errorAlmacenamiento = null;
let lecturaFallida = false;

const EJEMPLO = [
    {
        id: "inc-1",
        titulo: "Reparación PC Carlos",
        descripcion: "Reparar la fuente de alimentación del equipo de Carlos",
        estado: "abierto",
        prioridad: "alta",
        fechaCreacion: "2026-11-23T10:00:00.000Z",
        asignado: "Joel Caballero"
    }
]

function cargar() {

    try {
        const guardado = localStorage.getItem(CLAVE);

        if (!guardado) return structuredClone(EJEMPLO);

        const datos = JSON.parse(guardado);

        if (!Array.isArray(datos)) throw new Error("Formato no válido");

        return datos;

    } catch {
        lecturaFallida = true;
        errorAlmacenamiento = "No se han podido cargar los datos guardados, los cambios no se guardarán para prevenir la sobreescritura.";
        return [];
    }
}

const incidencias = cargar();

function guardar() {
    if(lecturaFallida) return;

    try {
        localStorage.setItem(CLAVE, JSON.stringify(incidencias));
    } catch {
        errorAlmacenamiento = "No se han podido guardar los cambios";
    }
}

export function obtenerErrorAlmacenamiento() {
    return errorAlmacenamiento;
}

export function obtenerIncidencias() {
    return structuredClone(incidencias);
}

export function obtenerIncidencia(id) {
    const inc = incidencias.find(inc => inc.id === id) ?? null;

    return structuredClone(inc);
}

export function crearIncidencia(datos) {
    const nueva = {...datos, id: crypto.randomUUID(), fechaCreacion: new Date().toISOString()};
    
    incidencias.push(nueva);
    guardar();

    return structuredClone(nueva);
}

export function validarIncidencia(datos) {
    const errores = {};
    const estados = ["abierto", "en proceso", "cerrado"];
    const prioridades = ["alta", "media", "baja"];

    if(datos.titulo.trim() === ""){
        errores.titulo="El título es obligatorio";
    }

    if(datos.descripcion.trim() === ""){
        errores.descripcion="La descripción es obligatoria";
    }

    if(datos.asignado.trim() === ""){
        errores.asignado="Debe haber una persona asignada";
    }

    if(!estados.includes(datos.estado)){
        errores.estado="Estado no válido";
    }

    if(!prioridades.includes(datos.prioridad)){
        errores.prioridad="Prioridad no válida";
    }

    return errores;
}

export function actualizarIncidencia(id, datos) {
    const indice = incidencias.findIndex(i => i.id === id);

    if(indice === -1) return null;

    const actualizada = {
        id: id,
        titulo: datos.titulo,
        descripcion: datos.descripcion,
        asignado: datos.asignado,
        estado: datos.estado,
        prioridad: datos.prioridad,
        fechaCreacion: incidencias[indice].fechaCreacion
    };

    incidencias[indice] = actualizada;
    guardar();

    return structuredClone(actualizada);
}

export function eliminarIncidencia(id) {
    const indice = incidencias.findIndex(i => i.id === id);

    if(indice === -1) return false;

    incidencias.splice(indice, 1);
    guardar();

    return true;
}