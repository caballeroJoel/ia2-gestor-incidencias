import { escaparHtml } from "../utils.js";

export function Listado({ incidencias, filtro = '' }) {
    if(incidencias.length === 0) return "<p>No hay incidencias.</p>";

    const filtradas = filtro === '' ? incidencias : incidencias.filter(inc => inc.estado === filtro);

    const inci = filtradas.map(
        (inc) => `
            <tr>
                <td><a href="#/incidencias/${encodeURIComponent(inc.id)}">${escaparHtml(inc.titulo)}</a></td>
                <td>${escaparHtml(inc.estado)}</td>
                <td>${escaparHtml(inc.prioridad)}</td>
                <td>${escaparHtml(inc.asignado)}</td>
                <td>
                    <a href="#/incidencias/${encodeURIComponent(inc.id)}/editar">Editar</a>
                    <button type="button" data-action="eliminar" data-id="${escaparHtml(inc.id)}">Eliminar</button>
                </td>
            </tr>
        `
    ).join('');

    const contenido = filtradas.length === 0 ? `
        <p>No hay incidencias con el estado "${escaparHtml(filtro)}".</p>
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
        <label for="filtro-estado">Filtrar por estado:</label>
        <select id="filtro-estado" data-action="filtrar">
            <option value="" ${filtro === '' ? 'selected' : ''}>Todos</option>
            <option value="abierto" ${filtro === 'abierto' ? 'selected' : ''}>Abierto</option>
            <option value="en proceso" ${filtro === 'en proceso' ? 'selected' : ''}>En proceso</option>
            <option value="cerrado" ${filtro === 'cerrado' ? 'selected' : ''}>Cerrado</option>
        </select>

        ${contenido}
    `;
}