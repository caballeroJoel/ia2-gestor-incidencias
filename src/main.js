import './styles.css'
import { resolverRuta } from './router.js';
import { obtenerErrorAlmacenamiento, crearIncidencia, validarIncidencia, actualizarIncidencia, eliminarIncidencia } from './services/incidenciasService.js';
import { Formulario } from './components/Formulario.js';
import { Detalle } from './components/Detalle.js';

const app = document.querySelector("#app");
let filtros = { estado: '', prioridad: '' };

function render() {
    if(!location.hash) {
        location.hash = '/incidencias';
        return;
    }
    const error = obtenerErrorAlmacenamiento() === null ? '' : `<p role="alert">${obtenerErrorAlmacenamiento()}</p>`;
    app.innerHTML = error + resolverRuta(location.hash, filtros);
}

window.addEventListener('hashchange', render);
render();

app.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const datos = Object.fromEntries(new FormData(e.target));

    const errores = validarIncidencia(datos);

    if(Object.keys(errores).length > 0) {
        app.innerHTML = Formulario({ incidencia: datos, errores});
        return;
    }

    const guardada = !datos.id ? crearIncidencia(datos) : actualizarIncidencia(datos.id, datos);

    if(guardada === null) {
        app.innerHTML = Detalle({ incidencia: null });
        return;
    }

    location.hash = `/incidencias/${encodeURIComponent(guardada.id)}`;

});

app.addEventListener('click', (e) => {
    if(e.target.closest('[data-action="limpiar"]')) {
        filtros = { estado: '', prioridad: '' };
        render();
        return;
    }

    const boton = e.target.closest('[data-action="eliminar"]');
    
    if(!boton) return;

    const confirmado = confirm("¿Quieres eliminar la incidencia?");

    if(!confirmado) return;

    eliminarIncidencia(boton.dataset.id);

    render();
});

app.addEventListener('change', (e) => {
    const select = e.target.matches('[data-action="filtrar"]');

    if(!select) return;

    filtros[e.target.name] = e.target.value;

    render();
});