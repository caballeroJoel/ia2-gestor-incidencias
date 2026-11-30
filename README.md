# Gestor de incidencias

SPA en JavaScript vanilla con Vite para gestionar incidencias: listado, detalle, alta, edición, eliminación y filtro por estado, con persistencia en `localStorage`.

Proyecto IA2 · M0612 · DAW2.

## Despliegue

Vercel: https://ia2-gestor-incidencias.vercel.app/
Despliegue: main.js
Versión: v1.0.0

## Instalación y scripts

```bash
npm install
npm run dev       # servidor de desarrollo
npm run build     # genera dist/
npm run preview   # sirve dist/ para comprobar el build
```

## Estructura

```
index.html                          header y nav fijos, <main id="app"> donde se pintan las vistas
src/
├── main.js                         punto de entrada: escucha hashchange, pinta en #app la vista del router, gestiona el submit del formulario por delegación, el click de eliminar, el cambio de filtro y muestra el aviso de error de almacenamiento.
├── router.js                       resolverRuta(hash, filtro): decide qué vista devolver según el hash
├── styles.css                      estilos
├── utils.js                        escaparHtml(): escapa texto de usuario antes de usar innerHTML
├── components/
│   ├── Listado.js                  tabla de incidencias con filtros y con enlace al detalle, eliminar y editar (devuelve un string HTML)
│   ├── Detalle.js                  ficha de una incidencia o "no encontrada" (devuelve un string HTML)
│   └── Formulario.js               formulario de creación y edición de incidencias (devuelve un string HTML)
└── services/
    └── incidenciasService.js       dueño de los datos; devuelve copias (lista o una por id); actualiza, crea, elimina y valida; guarda y lee de localStorage
```

## Modelo

| Campo | Valores |
|---|---|
| `id` | único y estable (`inc-1` para el ejemplo) |
| `titulo`, `descripcion`, `asignado` | texto |
| `estado` | `abierto`, `en proceso`, `cerrado` |
| `prioridad` | `baja`, `media`, `alta` |
| `fechaCreacion` | fecha ISO 8601 |

## Rutas

| Ruta | Vista | Estado |
|---|---|---|
| `#/incidencias` | Listado | hecho (E02) |
| `#/incidencias/nueva` | Alta | hecho (E03) |
| `#/incidencias/ID` | Detalle | hecho (E02) |
| `#/incidencias/ID/editar` | Edición | hecho (E03) |

Sin hash se redirige a `#/incidencias`. Cualquier otra ruta muestra "Vista no encontrada". El id se codifica con `encodeURIComponent` al crear el enlace y se descodifica en el router.

## Persistencia

Las incidencias se guardan en `localStorage`, con la clave `ia2-incidencias`, en formato JSON. Se guardan cada vez que se crea, se edita o se elimina una incidencia. Al arrancar la aplicación, si la clave no existe se cargan los datos de ejemplo. Si existe, se usan los datos guardados, aunque sea un array vacío. Si los datos guardados están corruptos (JSON roto o un valor que no es un array), se muestra un aviso, la lista empieza vacía y no se escribe nada en `localStorage`, para no sobrescribir los datos originales. Si falla el guardado, también se muestra un aviso y el cambio no se da por guardado.

## Limitaciones conocidas

- Los datos de guardan en cada nevegador
- El filtro vuelve a todas al recargar la página
- Si los datos estan corruptos hay que borrar la clave a mano

## Idioma y nombres

El enunciado está en catalán. Con permiso del profesor, ramas, commits, títulos de PR, rutas y campos están en castellano, manteniendo el formato de los mensajes (`feat(ia2-eNN): ...`).

El primer commit (`iniciar gestor de incidencias con vite`) no sigue el formato `chore(ia2): ...`. No se ha reescrito porque ya estaba publicado en `main`.

## Comprobaciones

### E01 · Modelo, módulos y listado (v0.1.0)

- ✅ Se muestra la tabla con la incidencia de ejemplo.
- ✅ Un título con `<b>hola</b>` se muestra como texto, sin interpretar el HTML.
- ✅ Con el array vacío se muestra "No hay incidencias.".
- ✅ `npm run build` sin errores y `npm run preview` muestra la tabla.

### E02 · Router y vista de detalle (v0.2.0)

- ✅ Abrir la raíz sin hash redirige a `#/incidencias`.
- ✅ Clic en el título de la tabla abre su detalle con todos los campos.
- ✅ `#/incidencias/inc-999` y `#/incidencias/` muestran "Incidencia no encontrada".
- ✅ Una ruta inventada (`#/loquesea`) muestra "Vista no encontrada".
- ✅ "Volver al listado" y los botones atrás/adelante del navegador funcionan.
- ✅ Sin errores en la consola del navegador.
- ✅ `npm run build` sin errores.
- ✅ `npm run preview` funciona igual que `npm run dev`.

### E03 · Formulario de alta y edición (v0.3.0)

- ✅ Una incidencia válida redirige a `#/incidencias/<id largo>`.
- ✅ El formulario vacío muestra tres errores: Título, Descripción y Asignado.
- ✅ Un título con solo espacios da error.
- ✅ Si hay errores, se conserva lo escrito en el resto de campos.
- ✅ Un título con `"hola" <b>x</b>` se muestra como texto en el formulario y en el detalle.
- ✅ Editar `inc-1` mantiene su id y su fecha.
- ✅ Un error al editar mantiene el botón "Guardar cambios".
- ✅ Al editar otra incidencia, el formulario muestra sus datos y no los de `inc-1`.
- ✅ `#/incidencias/inc-999/editar` muestra "Incidencia no encontrada".
- ✅ "Cancelar" en la edición vuelve al detalle sin cambios.
- ✅ "Cancelar" en el alta vuelve al listado sin crear nada.
- ✅ El formulario se puede usar solo con teclado.
- ✅ Sin errores en la consola del navegador.
- ✅ `npm run build` sin errores.
- ✅ `npm run preview` funciona igual que `npm run dev`.

### E04 · Eliminación y filtro por estado (v0.4.0)

- ✅ "Eliminar" pide confirmación y, al aceptar, quita solo esa fila.
- ✅ Al cancelar el diálogo, la incidencia sigue en el listado.
- ✅ Después de navegar varias veces, el diálogo sale una sola vez.
- ✅ El filtro muestra solo las incidencias del estado elegido.
- ✅ El select se queda en la opción elegida.
- ✅ "Todos" vuelve a mostrar todas las incidencias.
- ✅ Un filtro sin resultados muestra "No hay incidencias con el estado cerrado".
- ✅ Al editar una incidencia filtrada, el filtro se mantiene al volver al listado.
- ✅ Eliminar con el filtro puesto no afecta a las de otros estados.
- ✅ Al eliminar la última incidencia sale "No hay incidencias.", sin filtro.
- ✅ El filtro y "Eliminar" se pueden usar solo con teclado.
- ✅ Sin errores en la consola del navegador.
- ✅ `npm run build` sin errores.
- ✅ `npm run preview` funciona igual que `npm run dev`.

### E05 · Persistencia y versión final (v1.0.0)

- ✅ Una incidencia creada sigue ahí al recargar.
- ✅ Los cambios de una edición se mantienen al recargar, con el mismo id y fecha.
- ✅ Una incidencia eliminada sigue eliminada al recargar.
- ✅ Al eliminar todas y recargar sale "No hay incidencias.", sin `inc-1`.
- ✅ Al borrar la clave y recargar vuelve `inc-1`.
- ✅ Recargar en el detalle y en la edición muestra la incidencia correcta.
- ✅ Atrás y adelante muestran las vistas y los datos correctos.
- ✅ Con `{roto` en la clave sale un aviso y la lista vacía, sin errores en la consola.
- ✅ Con `{roto`, crear una incidencia no sobrescribe el valor de Local Storage.
- ✅ El CRUD completo se puede hacer solo con teclado.
- ✅ Después de navegar mucho, el diálogo de eliminar sale una sola vez.
- ✅ `npm run build` sin errores.
- ✅ `npm run preview` funciona igual que `npm run dev`.
- ✅ En Vercel la app funciona y los datos persisten al recargar.

## Trazabilidad

| Ejercicio | Sesiones | Rama | Commits | PR | Tag · merge | Comprobaciones |
|---|---|---|---|---|---|---|
| E01 | S2, S5, S6 | `ia2/e01-listado` | `ee36b91`, `91ebc3a` (fix), `b0d8d3d`, `f0f6a5c` | [#1](https://github.com/caballeroJoel/ia2-gestor-incidencias/pull/1) | `v0.1.0` · `59ac4cf` | 4/4 ✅ (ver E01) |
| E02 | S3, S6 | `ia2/e02-vistas` | `17e3094`, `3bec60d`, `17e16e4`, `6f75ade`, `3bfce4b` | [#2](https://github.com/caballeroJoel/ia2-gestor-incidencias/pull/2) | `v0.2.0` · `fe7f578` | 8/8 ✅ (ver E02) |
| E03 | S3, S4, S6 | `ia2/e03-formulario` | `b8f45a6`, `67ba9bb`, `5720e07` | [#3](https://github.com/caballeroJoel/ia2-gestor-incidencias/pull/3) | `v0.3.0` · `59b056d` | 15/15 ✅ (ver E03) |
| E04 | S2, S3, S5 | `ia2/e04-filtro-eliminacion` | `71eb5da`, `720adea`, `ce4f272` | [#4](https://github.com/caballeroJoel/ia2-gestor-incidencias/pull/4) | `v0.4.0` · `216e0c8` | 14/14 ✅ (ver E04) |
| E05 | S5, S6 | `ia2/e05-persistencia` | `c318f24`, `a14c675`, `docs (este commit)` | pendiente | pendiente | 14/14 ✅ (ver E05) |
