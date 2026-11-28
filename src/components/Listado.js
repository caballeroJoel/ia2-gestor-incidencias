import { escaparHtml } from "../utils.js";

export function Listado({ incidencias }) {
    if(incidencias.length === 0) return "<p>No hay incidencias.</p>";

    const inci = incidencias.map(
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

    return `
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
}