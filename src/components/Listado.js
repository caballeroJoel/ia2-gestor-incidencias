import { escaparHtml } from "../utils.js";

// "en proceso" -> "en-proceso", para usarlo como nombre de clase
const clase = (valor) => escaparHtml(String(valor).replace(/\s+/g, '-'));

function opcion(valor, texto, actual) {
    return `<option value="${valor}" ${actual === valor ? 'selected' : ''}>${texto}</option>`;
}

export function Listado({ incidencias, filtros = { estado: '', prioridad: '' } }) {
    if(incidencias.length === 0) return `<p>No hay incidencias.</p><a class="boton" href="#/incidencias/nueva">+ Nueva incidencia</a>`;

    const contar = (estado) => incidencias.filter(inc => inc.estado === estado).length;
    const estadisticas = `
        <section class="estadisticas" aria-label="Resumen">
            <div class="tarjeta"><strong>${incidencias.length}</strong><span>Total incidencias</span></div>
            <div class="tarjeta"><strong>${contar('abierto')}</strong><span>Abiertas</span></div>
            <div class="tarjeta"><strong>${contar('en proceso')}</strong><span>En proceso</span></div>
            <div class="tarjeta"><strong>${contar('cerrado')}</strong><span>Cerradas</span></div>
        </section>
    `;

    const filtradas = incidencias.filter(inc =>
        (filtros.estado === '' || inc.estado === filtros.estado) &&
        (filtros.prioridad === '' || inc.prioridad === filtros.prioridad)
    );

    const inci = filtradas.map(
        (inc) => `
            <tr>
                <td><a href="#/incidencias/${encodeURIComponent(inc.id)}">${escaparHtml(inc.titulo)}</a></td>
                <td><span class="badge estado-${clase(inc.estado)}">${escaparHtml(inc.estado)}</span></td>
                <td><span class="badge prioridad-${clase(inc.prioridad)}">${escaparHtml(inc.prioridad)}</span></td>
                <td>${escaparHtml(inc.asignado)}</td>
                <td>
                    <a href="#/incidencias/${encodeURIComponent(inc.id)}/editar">Editar</a>
                    <button type="button" data-action="eliminar" data-id="${escaparHtml(inc.id)}">Eliminar</button>
                </td>
            </tr>
        `
    ).join('');

    const contenido = filtradas.length === 0 ? `
        <p>No hay incidencias con los filtros seleccionados.</p>
    ` : `
        <table>
            <thead>
                <tr>
                    <th>Título</th>
                    <th>Estado</th>
                    <th>Prioridad</th>
                    <th>Asignado</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                ${inci}
            </tbody>
        </table>
    `;

    return `
        ${estadisticas}

        <section class="filtros" aria-label="Filtros">
            <div>
                <label for="filtro-estado">Estado</label>
                <select id="filtro-estado" name="estado" data-action="filtrar">
                    ${opcion('', 'Todos', filtros.estado)}
                    ${opcion('abierto', 'Abierto', filtros.estado)}
                    ${opcion('en proceso', 'En proceso', filtros.estado)}
                    ${opcion('cerrado', 'Cerrado', filtros.estado)}
                </select>
            </div>
            <div>
                <label for="filtro-prioridad">Prioridad</label>
                <select id="filtro-prioridad" name="prioridad" data-action="filtrar">
                    ${opcion('', 'Todas', filtros.prioridad)}
                    ${opcion('alta', 'Alta', filtros.prioridad)}
                    ${opcion('media', 'Media', filtros.prioridad)}
                    ${opcion('baja', 'Baja', filtros.prioridad)}
                </select>
            </div>
            <button type="button" class="limpiar" data-action="limpiar">Limpiar filtros</button>
        </section>

        <div class="acciones-listado">
            <a class="boton" href="#/incidencias/nueva">+ Nueva incidencia</a>
        </div>

        ${contenido}
    `;
}
