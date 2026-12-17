# English_Quest — Tests y flashcards

Versión independiente, sin servidor ni instalación de dependencias. Está diseñada para GitHub Pages y conserva el sistema de tests autocorregibles de la web anterior. La interfaz se adapta a pantallas pequeñas.

## Empezar
- Descomprime el ZIP en una carpeta y abre **index.html** con un navegador moderno.
- La colección de 100 tarjetas prácticas se incluye también en default-decks.js para que se pueda usar al abrir la página como archivo local.
- Las páginas de GitHub se sirven a través de HTTPS, por lo que constituyen el modo recomendado de uso desde distintos dispositivos.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub (o elige el tuyo).
2. Sube el contenido del ZIP a la raíz del repositorio. Debe quedar index.html al mismo nivel que app.js, style.css, default-decks.js, .nojekyll y la carpeta decks. Incluye .nojekyll si subes mediante Git.
3. En **Settings → Pages**, elige **Deploy from a branch** en la configuración de publicación.
4. Selecciona la rama donde subiste los archivos (por ejemplo, main) y la carpeta raíz (/). Guarda. GitHub te indicará la URL cuando la publicación esté lista.
5. Abre esa misma URL en tus dispositivos.

Documentación oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

Advertencia: no publiques flashcards ni audios que contengan información privada o materiales para los que no tengas autorización. Los sitios de GitHub Pages normalmente son accesibles públicamente.

## Incorporar nuevas colecciones
### A. Desde la aplicación
En **Colecciones → Importar JSON**, selecciona uno o varios archivos. Cada archivo se incorpora como una colección independiente. Si su identificador coincide con una colección existente, se pide confirmación antes de actualizarla. Las tarjetas importadas así se guardan en el navegador de ese dispositivo; no se publican automáticamente en GitHub.

### B. Colecciones disponibles en todos los dispositivos
1. Exporta una colección desde la aplicación o prepara un archivo JSON con el formato de abajo.
2. Sube el JSON a la carpeta decks/ de tu repositorio.
3. Añade el nombre del archivo a decks/manifest.json. Por ejemplo:

```json
{
  "collections": [
    "practico100.json",
    "mi_nueva_coleccion.json"
  ]
}
```

La web carga automáticamente los archivos de este índice cuando se sirve por HTTP/HTTPS. No se puede editar un repositorio desde la aplicación: los cambios del índice se suben a GitHub manualmente. El índice no se carga mediante fetch cuando se abre index.html como archivo local; en ese caso se usa la colección incluida y las importaciones locales.

## Formato JSON
El formato básico de las tarjetas se conserva; también es compatible con los JSON anteriores. Se admite un objeto con una propiedad cards o un array de tarjetas. Los campos en y es son obligatorios; en contiene la palabra, expresión o pregunta, y es su significado o respuesta.

```json
{
  "version": 1,
  "id": "casa-a2",
  "title": "Casa y hogar A2",
  "cards": [
    {
      "id": "casa-001",
      "en": "Bookshelf",
      "es": "Estantería",
      "category": "Vocabulario",
      "level": "A2",
      "exampleEn": "The books are on the bookshelf.",
      "exampleEs": "Los libros están en la estantería.",
      "wordAudio": "",
      "exampleAudio": ""
    }
  ]
}
```

- exampleEn y exampleEs: frase inglesa y su traducción. Para archivos antiguos, se reconoce también example como frase inglesa cuando no coincide con las notas gramaticales conocidas del archivo original. Se admiten varias variantes habituales como example_en, example_es, exampleTranslation, sentenceEn y sentenceEs.
- note: observación didáctica opcional.
- spokenEn: texto inglés alternativo para la pronunciación, útil si el anverso es un ejercicio incompleto.
- wordAudio y exampleAudio: campos opcionales con dirección del audio de la palabra y de la frase, respectivamente. Pueden contener una URL HTTPS, una URL de datos de tipo audio/base64 o una ruta relativa al JSON para colecciones alojadas en el índice (por ejemplo audio/bookshelf.mp3). Los archivos de audio deben estar publicados y accesibles. Para un JSON importado desde el dispositivo, utiliza URLs absolutas o audio embebido si quieres usar grabaciones propias; el navegador no puede leer por sí solo archivos vecinos del JSON.
- Mantén el id de colección y los id de tarjeta si actualizas una colección para que el progreso se conserve.
- No hace falta escribir los campos de audio para obtener voz sintetizada. Si una tarjeta no contiene una frase, no se puede reproducir un ejemplo inexistente: añade exampleEn.

Se incluye plantilla_flashcards.json como ejemplo de nueva colección; no se añade automáticamente al índice.

## Audio
- En **Tarjetas**, puedes escuchar la palabra o expresión, mostrar la respuesta y escuchar su frase de ejemplo.
- En **Tests**, la voz de la palabra se puede escuchar cuando la pregunta ya está en inglés; tras corregir, aparecen los botones pertinentes de pronunciación. No se revela la expresión inglesa antes de responder si se pregunta por una traducción al inglés.
- Si hay una grabación propia asociada, se intenta reproducir primero. En su defecto, se usa Speech Synthesis (Web Speech API) del navegador.
- Elige en Colecciones la preferencia británica o americana. La disponibilidad, la calidad de la voz y su funcionamiento sin Internet dependen del sistema y del navegador. La aplicación no incorpora un motor de voz ni 200 grabaciones MP3.
- En ejercicios gramaticales, se lee la oración correcta; no hay una palabra independiente que escuchar cuando la tarjeta es una frase completa.

## Progreso
El progreso, las colecciones importadas y los tests terminados se guardan localmente (localStorage). No hay cuentas ni servidor de sincronización. En Colecciones, exporta una copia de seguridad JSON y restáurala en el otro dispositivo. También se pueden restaurar las copias de seguridad de la versión anterior. Al restaurar se reemplazan las importaciones y el progreso locales previa confirmación. La copia contiene colecciones y datos de progreso, por lo que no es aconsejable publicarla en el repositorio.

Los tests permiten mezclar categorías y colecciones, priorizar nuevas tarjetas o errores, repasar respuestas equivocadas y consultar resultados. Las colecciones muy pequeñas pueden generar preguntas de respuesta escrita cuando no existen tres distractores distintos. Las preguntas creadas a partir de colecciones importadas usan sus propias traducciones como alternativas; revisa bien las tarjetas si incluyen significados muy parecidos.

## Colección inicial
Las 100 tarjetas de vocabulario, gramática, expresiones y phrasal verbs proceden del archivo english_pocket_100_tarjetas(2).json. Se conservaron los anversos, las traducciones/respuestas y las notas. Se añadieron frases didácticas y traducciones para todas las tarjetas sin contexto en inglés; las 25 frases originales de phrasal verbs se mantuvieron y se tradujeron. Todo el texto de pronunciación se genera a partir de estos campos. La colección inicial completa está en decks/practico100.json.

## Comprobaciones
Se comprobaron mediante ejecución JavaScript las 100 tarjetas, la generación de 2.000 preguntas, el cálculo de aciertos, el repaso de errores, la importación y validación de JSON, las copias de seguridad y los controles de los dos tipos de audio. No se probó la reproducción real de la voz ni la interfaz visual en todos los navegadores. 
