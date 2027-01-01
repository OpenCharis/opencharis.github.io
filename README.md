**Español** · [English](README.en.md)

# Charis

[Web](https://opencharis.github.io/) · [Manifiesto](https://opencharis.github.io/manifiesto.html) · [Sistema de diseño](https://opencharis.github.io/diseno.html) · [Colaborar](https://github.com/OpenCharis/.github/blob/main/CONTRIBUTING.md)

Creamos aplicaciones cristianas gratuitas y de código abierto para orar, leer la Biblia y servir a los demás. Ya puedes probar dos en beta: [Kairós](https://opencharis.github.io/kairos/#/es/home), un atlas bíblico ([código](https://github.com/OpenCharis/kairos)), y [Ebenezer](https://opencharis.github.io/ebenezer/#/es), un diario de oración ([código](https://github.com/OpenCharis/ebenezer)). Otras dos propuestas están en estudio. [Comparte una necesidad de tu comunidad](https://github.com/OpenCharis/.github/issues/new) sin incluir información privada.

## Desarrollo

Se puede abrir `docs/index.html` directamente. Para regenerar las páginas usa Node.js 22 o posterior desde la raíz. No hay paquetes que instalar.

```sh
node tests/check.mjs
```

El comando ejecuta `src/build.mjs`, compara la estructura de ambas traducciones y comprueba los enlaces internos, las secciones y los archivos locales. Incluye los HTML generados en el mismo commit. GitHub Pages sirve `docs/` desde `main`.

- Modifica juntos `src/es.json` y `src/en.json`. Mantén las copias del manifiesto en `src/` alineadas con [el texto de la organización](https://github.com/OpenCharis/.github/blob/main/MANIFIESTO.md).
- Las plantillas están en `src/build.mjs`. Los dibujos e iconos se generan desde `src/art.mjs`. Los estilos específicos del sitio están en `docs/assets/site.css`.
- Revisa cada página en español e inglés con teclado, ampliación y pantalla pequeña. Comprueba el menú, el foco y el cambio de idioma. Consulta [AGENTS.md](AGENTS.md).

## Criterios técnicos para Charis

1. Empieza por una necesidad real y la solución más sencilla de mantener. La web entrega HTML y CSS estáticos, funciona sin JavaScript y carga recursos locales.
2. Evita recoger datos innecesarios. Esta web no instala cookies, rastreadores ni formularios propios. Las sugerencias se publican en GitHub. [GitHub Pages registra direcciones IP por seguridad](https://docs.github.com/es/pages/getting-started-with-github-pages/what-is-github-pages).
3. Diseña para teclado, lectores de pantalla y conexiones lentas. Incluye español e inglés desde el inicio. Antes de incorporar un texto bíblico verifica el permiso de su edición. Aquí enlazamos las referencias.
4. Documenta cómo probar cada proyecto, qué datos maneja y qué licencia cubre cada parte. La elección de licencia para futuras aplicaciones se hará en su propio repositorio.

## Reutilizar el sistema de diseño

Copia [system.css](docs/assets/system.css) junto a la carpeta [fonts](docs/assets/fonts/) con sus licencias. La hoja define estilos base globales, colores, tipografía, espaciado, foco y componentes como `.button`, `.text-link`, `.actions` y `.card`. Usa [la guía visual](https://opencharis.github.io/diseno.html) como ejemplo. Los símbolos de marca se gestionan por separado.

## Licencias

La [licencia MIT](LICENSE) cubre el código de la web y de sus componentes. La marca Charis, sus logotipos, la ilustración del olivo y los textos editoriales quedan fuera de esa licencia. Los originales gráficos están en [OpenCharis/brand](https://github.com/OpenCharis/brand). El símbolo de GitHub identifica el enlace a ese servicio. Las fuentes se distribuyen en WOFF2 con sus licencias SIL Open Font License [Fraunces](docs/assets/fonts/Fraunces-OFL.txt) e [Inter](docs/assets/fonts/Inter-OFL.txt).

Los símbolos y las capturas de `docs/assets/kairos/` y `docs/assets/ebenezer/` proceden de [Kairós](https://github.com/OpenCharis/kairos/blob/main/NOTICE.md) y [Ebenezer](https://github.com/OpenCharis/ebenezer/blob/main/NOTICE.md) y conservan sus condiciones de uso. Al publicar otra versión de una app actualiza el enlace al APK en `src/build.mjs` y su prueba.
