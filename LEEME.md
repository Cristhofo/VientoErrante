# Viento Errante — landing page

Session mead 100% en frío · Punta Arenas, Magallanes.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | **La página.** Todo el CSS y el JS van dentro; las imágenes se cargan desde `imagenes/`. Esto es lo que se sube a un hosting. |
| `artefacto.html` | La misma página con las imágenes incrustadas en base64, para publicarla como Artifact. **No la edites a mano:** se regenera desde `index.html`. |
| `imagenes/*.webp` | Las diez estampas, con el papel normalizado al mismo tono que el fondo de la página. |
| `imagenes/originales/` | Los PNG originales a resolución completa. Sirven para etiquetas, Instagram o reimpresiones. Los que empiezan con `c-` son las versiones con color. |
| `formulario/crear-ficha-de-cata.gs` | Script que crea el formulario de cata completo en tu cuenta de Google. Ver más abajo. |

## El color puntual

Cada grabado lleva **una sola tinta de color**, y solo sobre la materia prima: ámbar la miel y la hidromiel, morado el calafate, rojo las frambuesas, dorado la paramela, verde la yerba mate. Todo lo demás queda en negro sobre papel. Los dos emblemas del gaucho van sin color a propósito, porque son el logo.

El script que procesa las estampas separa color de gris usando **croma absoluto** (`max(R,G,B) − min(R,G,B)`), no saturación HSV: en los píxeles casi negros una diferencia de dos niveles entre canales ya da saturación alta, así que la tinta negra se habría teñido entera.

## La película

`video/viento-errante.mp4` — 27 segundos, sin sonido, 4 MB. Son seis planos de 5 s animados desde las mismas estampas y encadenados con fundidos de 0,6 s.

Está montada sobre un lienzo de 1280×956 con las barras del **color del papel**, porque los planos salieron con proporciones distintas (el modelo respeta la de la imagen de inicio, no la que se le pide). Contra el fondo de la página esas barras no se ven.

En la página:

- `preload="none"` — los 4 MB **no se descargan** hasta que la sección entra en pantalla. Quien no baje del héroe no paga ese peso.
- Arranca sola, en bucle y sin sonido, con `IntersectionObserver` y un respaldo por scroll para navegadores donde el observer no dispara.
- Con `prefers-reduced-motion` no arranca: aparecen los controles y decide la persona.
- Un clic la pausa y la reanuda.

### La versión para Reels

`video/viento-errante-reel.mp4` — 1080×1920, 20 MB, para Instagram. Es la misma película montada sobre un pliego vertical: el rótulo apilado arriba con la bajada y el filete, la película al centro y abajo la cuenta en ámbar. Usa Bodoni MT y Consolas, las mismas tipografías de la página.

No se sube al sitio (está en `.vercelignore`): es solo para publicar en Instagram. Se regenera con `fondo_reel.py` + un `overlay` de ffmpeg.

**No lleva música a propósito** — conviene ponerla dentro de Instagram, con su propio catálogo: está licenciado para la plataforma y usar audio de tendencia ayuda al alcance, cosa que un audio incrustado no hace.

Fuera del repositorio (ver `.gitignore`): `video/planos/` con los seis clips sueltos, y `video/viento-errante-master.mp4`, el máster sin comprimir de 18 MB. Ese máster es el que sirve para reencuadrar a otros formatos.

**El Artifact de Claude no lleva la película** — ese formato incrusta todo en un solo archivo y no puede cargar recursos externos. La versión con video es la de Vercel.

## Sin marcos ni márgenes

Las láminas van recortadas al dibujo: se les quitó el margen de papel y, en las tres que lo traían, la línea de marco impresa. El dibujo llega al borde del archivo, así que en la página no se ve dónde empieza ni termina la imagen.

Detectar el marco no es tan simple como mirar el píxel del borde: el grabado deja motas de tinta sueltas en el margen del papel que corren la caja de recorte. El script escanea hacia adentro buscando la primera fila que sea prácticamente 100% negra — el rayado del cielo, por denso que sea, siempre deja blancos entre línea y línea.

## Cómo está pensada

Un solo mundo visual, a propósito: tinta negra sobre papel, sin tema oscuro.

El fondo de la página vale **exactamente** lo mismo que el papel de las estampas (`#F2EFE6`, la constante `PAPEL` del script que las genera). Por eso las láminas no llevan borde ni sombra: no se ve dónde termina la imagen y empieza la hoja, y las líneas de viento talladas en cada grabado continúan en el viento dibujado en canvas que corre detrás de toda la página.

Si cambias `--paper` en el CSS, hay que regenerar las estampas con el mismo valor o aparece un halo rectangular alrededor de cada una.

## Para publicarla

Es HTML estático: no necesita servidor, build ni dependencias. Se sube `index.html` + la carpeta `imagenes/` + `vercel.json` y listo. Son 14 archivos, ~3,2 MB.

Ya están preparados dos archivos de despliegue:

- **`vercel.json`** — URLs limpias y cabeceras. Las imágenes van con `max-age=86400, stale-while-revalidate=604800`: un día en caché y una semana revalidando en segundo plano. **No se usa `immutable` a propósito**, porque las estampas se han regenerado varias veces con el mismo nombre de archivo y con `immutable` los navegadores se quedarían con la versión vieja durante un año.
- **`.vercelignore`** — deja fuera del sitio los PNG originales (~40 MB de material de trabajo), `artefacto.html`, este LEEME y la carpeta del formulario.

### Desplegar en Vercel

Opción A, por línea de comandos (una vez que tengas Node instalado):

```bash
npm i -g vercel
```

Después, parado dentro de la carpeta del proyecto:

```bash
vercel --prod
```

La primera vez abre el navegador para que inicies sesión, pregunta si es un proyecto nuevo y detecta solo que es un sitio estático — se acepta todo por defecto.

Opción B, por GitHub — **ya está hecho hasta acá**: el código está en
[github.com/Cristhofo/VientoErrante](https://github.com/Cristhofo/VientoErrante), rama `main`, repositorio público.

Solo falta importarlo en Vercel, y eso tiene que hacerlo una persona porque implica autorizar la app de Vercel en la cuenta de GitHub:

1. [vercel.com/new](https://vercel.com/new) → *Import Git Repository*.
2. Si es la primera vez, *Adjust GitHub App Permissions* y le das acceso a `VientoErrante`.
3. **Framework Preset: Other.** Sin build command, sin install command, sin output directory. Es HTML plano, no hay nada que compilar.
4. *Deploy*.

Desde ahí, cada `git push` a `main` republica solo.

El `.gitignore` deja fuera `imagenes/originales/` (~40 MB de PNG regenerables) y `artefacto.html`. Guarda los originales aparte, en disco o Drive.

### Para actualizar el sitio después

```bash
git add -A && git commit -m "lo que cambiaste" && git push
```

Y si además quieres refrescar el Artifact de Claude, hay que regenerar `artefacto.html` desde `index.html` (ver el script de construcción).

### Verla en local

```bash
python -m http.server 8321 --directory "Primera Landing Page"
```

## Qué NO aparece en la página, a propósito

Se sacó todo lo que permitiría reproducir la receta:

- Tipo de miel, proporción miel/agua y gramos por litro
- Cepa de levadura, nutriente y esquema de nutrición
- Densidad inicial y final
- Descloración: producto, dosis y tiempos
- Priming: azúcar, cantidad y mililitros por botella
- Equipo y marcas
- Días exactos de fermentación

Lo que sí queda son los argumentos de venta, que no son reproducibles: 100% en frío, nunca sobre 40 °C, sin pasteurizar, fermentado hasta seco, carbonatación natural en botella, ~2 meses de guarda, 5,2–5,5%, 330 cc, sin gluten y el origen.

**Si vuelves a tocar el texto, mantén ese criterio.** Es fácil que se cuele un dato de la bitácora sin darse cuenta.

## La lista de espera

Son **dos cosas distintas** y conviene no confundirlas:

- **La lista permanente** (`crearListaDeEspera`) — siempre abierta, es la que va en la página. Es el activo: alguien llega un martes cualquiera, se anota y queda. Sin ella, cada aviso de Instagram empieza de cero.
- **Los cupos por lote** (`abrirCuposDeLote`) — un formulario nuevo por cada lote, con su propia planilla. Le avisas a la lista, ellos confirman ahí, y cuando se llenan corres `cerrarCupos`.

Todo está en `formulario/crear-lista-de-espera.gs`, con instrucciones adentro. Se corre igual que el otro: script.google.com → Nuevo proyecto → pegar → Ejecutar.

La lista permanente **ya está creada y conectada**:

- **Para compartir** (la que usa la página): `https://docs.google.com/forms/d/e/1FAIpQLSewaa5gUl9sgyhRxQhdpk8LPEfpkT130PWEJqU5w8mZ3pM_Zg/viewform`
- **Para editarla**: `https://docs.google.com/forms/d/180N16e63CZB4eRw0M9s5eLkg7EKMw4viZPmY6Pf58Y4/edit`
- **La lista** (planilla): `https://docs.google.com/spreadsheets/d/13O5AFXUbUO9gibh93mW1P1RHvxWdW2Em5WIMKV_GmFI/edit`

`crearListaDeEspera()` no se vuelve a correr nunca. Las otras dos sí, una vez por lote.

### Cuando abras cupos de un lote

En `index.html`, dentro de la sección `#trato`, hay un bloque comentado `CUPOS ABIERTOS`. Lo descomentas, le pegas la URL que te dio `abrirCuposDeLote()`, ajustas el nombre del lote y las botellas, y `git push`. Cuando se llenen, lo vuelves a comentar y corres `cerrarCupos()`.

## La ficha de cata

Ya está conectada. Las tres direcciones del formulario:

- **Para compartir** (la que usa la página): `https://docs.google.com/forms/d/e/1FAIpQLSdllYnEtrVpswejWbDg9nSUwzTh1I5wqvToeSJLnt10IUYIPw/viewform`
- **Para editarlo**: `https://docs.google.com/forms/d/11WW75fLRs4e9nyDC-pXbPjtAOuS80rBUDQ4-YuWqp_U/edit`
- **Respuestas**: `https://docs.google.com/spreadsheets/d/1nvYfKBUL7qet543c097KyGJ3-25ebsVE9vAjTMWzQyU/edit`

El script que lo generó quedó en `formulario/crear-ficha-de-cata.gs`, por si algún día quieres rehacerlo desde cero o crear una variante.

Si el `href` del botón vuelve a quedar en `PEGAR_AQUI_...`, el propio JavaScript de la página lo desactiva y lo muestra como «próximamente», para que nunca quede un botón roto en vivo.

El formulario queda con dos partes: una básica de ~2 minutos para cualquiera, y una técnica opcional (aspecto, aroma, boca, defectos, puntaje) que solo aparece si la persona declara que cata con oficio. **No pide correo y no registra quién responde** — es anónimo de verdad. La única forma de identificarse es escribir el Instagram en la última pregunta, que lo advierte.

Si más adelante quieres respuestas dentro de la propia página en vez de en Google Forms, hace falta un backend; la página es estática y no puede guardar nada por sí sola.

## Pendiente

- **Pegar la URL del formulario** (ver arriba). Es lo único que hoy queda a medias en la página.
- **`imagenes/emblema.webp`** es un grabado generado, no tu logo real. Buscar `REEMPLAZAR` en `index.html` para cambiarlo cuando tengas el archivo original.
- La marca en la página es **Viento Errante** (la del Instagram), no «Hidromiel Navegantes» como figura en el dossier. Si el nombre comercial definitivo es otro, cambiarlo en el `<title>`, la barra superior, el héroe y el pie.
- **No aparece el precio.** El dossier sugiere $4.000–4.500 la botella de 330 cc, pero como todavía no hay venta formal, la página no lo menciona.
- **Sin claims de salud**, siguiendo la advertencia del dossier. Sí aparece «naturalmente sin gluten», que es válido.
- El pie incluye graduación, consumo responsable y prohibición de venta a menores. Falta agregar **calorías** en la etiqueta física (obligatorio desde julio 2024, Ley 19.925 art. 40 bis).
