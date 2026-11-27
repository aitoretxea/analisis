# Aitoretxea SpA — sitio institucional y editorial bilingüe

**Versión:** integración 2.0 · 26 de noviembre de 2026  
**Destino previsto:** GitHub Pages · repositorio `aitoretxea/analisis` · rama `main`  
**Estado:** paquete preparado; no implica que esté publicado en GitHub Pages.

## Objetivo y posicionamiento

Sitio institucional y editorial para presentar a Aitoretxea SpA y desarrollar conocimiento sobre patrimonio en sentido amplio. Combina una carta institucional y herramientas de orientación con una biblioteca documental, reflexiones y trazabilidad de fuentes.

La propuesta de valor digital es ayudar a comprender y ordenar situaciones patrimoniales desde una mirada humana y multidisciplinaria, sin confundir bienes, derechos, titularidad, transferibilidad, valor económico, memoria, cultura y pertenencia.

## Arquitectura y criterio de integración

- `index.html`: carta institucional principal basada en el HTML completo aportado por el usuario desde NotebookLM. Conserva sus siete secciones, contenido bilingüe, explorador de ocho dimensiones, veinte ámbitos declarados, método de siete fases, orientador de complejidad, lista documental, principios editoriales, transparencia y minuta local.
- `analisis/`: biblioteca de documentos.
- `analisis/v0/`: V.0 original de “Blindaje Patrimonial, Gobernanza Corporativa y Planificación Sucesoria en Chile”, con adaptador web externo.
- `analisis/v0/fuente-v0-original.html`: original anterior preservado sin modificar.
- `analisis/v1/`: propuesta editorial V.1 separada y no aprobada.
- `reflexiones/`: cuaderno editorial. Los temas en preparación continúan identificados como tales.
- `herramientas/`: índice de acceso a las dos herramientas que viven en la carta institucional; evita mantener una segunda copia funcional.
- `fuentes/`: registro de fuentes, créditos, trazabilidad, discrepancias y límites de evidencia.
- `fuentes/notebooklm-original.html`: copia exacta del nuevo HTML recibido.
- `assets/images/hero-editorial.webp`: imagen original generada para el sitio; es ilustrativa y no representa un inmueble real de Aitoretxea.
- `.github/workflows/pages.yml`: flujo de despliegue de GitHub Pages.

## Qué se incorporó desde la nueva versión

1. Navegador lateral de solapa en el borde, con adaptación a móvil.
2. Selector Español / English con traducciones para la carta institucional.
3. Taxonomía interactiva de ocho dimensiones patrimoniales.
4. Veinte especialidades listadas por LinkedIn, agrupadas en cuatro pilares. Se identifican como ámbitos autodeclarados, no como prestaciones verificadas una a una.
5. Método multidisciplinario en siete fases.
6. Orientador preliminar de complejidad sucesoria y patrimonial.
7. Lista documental interactiva con progreso.
8. Acordeón de principios editoriales.
9. Tabla de transparencia registral y advertencias.
10. Formulario que solo genera una minuta local descargable/copible; no envía datos, no contacta a Aitoretxea y no sustituye un formulario conectado.

## Criterios de no redundancia

- La carta institucional contiene la explicación principal y las herramientas completas.
- La página `herramientas/` solo dirige a las herramientas de la carta, no duplica su lógica.
- La biblioteca mantiene los documentos V.0 y V.1.
- Reflexiones y biblioteca no repiten la carta institucional: alojan contenido editorial y documentos.
- La página de fuentes conserva el detalle de procedencia y las discrepancias, en lugar de duplicarlo extensamente en cada sección.

## Evidencia, cautelas y privacidad

- La página de empresa de LinkedIn es la fuente institucional primaria; el perfil individual es complementario.
- Las veinte especialidades son declaraciones de LinkedIn. No acreditan por sí solas prestación efectiva, dotación, habilitaciones ni autorizaciones.
- RUT, inicio de actividades, código 949909, régimen tributario y algunos domicilios provienen de fuentes secundarias en la investigación previa. No se obtuvo certificado individual actualizado del SII.
- Existe una discrepancia de domicilio entre ChilePymes (Los Lagos, Región de Los Ríos) y JobAdvisor (Lo Barnechea, Región Metropolitana); no se resuelve ni se afirma un domicilio legal vigente.
- La relación jurídica exacta entre Aitoretxea SpA y Aitoretxea y Asociados requiere revisión documental.
- No se afirma autorización CMF para intermediación financiera ni administración de fondos.
- Se eliminó el RUT del encabezado principal; permanece en la tabla de transparencia con advertencia de verificación.
- La minuta de consulta se procesa en memoria del navegador. La persistencia del estado del host excluye el nombre, correo, región, síntesis y minuta generada.
- No se publica información familiar reservada, situaciones personales de coherederos ni detalles privados de activos.
- No se inventó correo, teléfono, CRM, agenda, backend o envío de formularios.
- No se encontró un logotipo corporativo oficial. La “A” es un monograma tipográfico provisional.
- La V.0 permanece separada e íntegra; la V.1 sigue rotulada como propuesta no aprobada.
- El contenido jurídico y tributario de la V.0 no fue validado ni actualizado en esta integración.

## Diseño y accesibilidad

- Paleta y tipografías tomadas de la identidad visual documentada en la V.0: marfil, blanco cálido, arena, azul marino, verde y latón; Libre Caslon Text e Inter.
- Bordes rectos, reglas finas, composición editorial y jerarquía serif/sans.
- Imagen principal generada específicamente para esta versión, de uso ilustrativo.
- Diseño responsive, navegación lateral, áreas táctiles de al menos 44 px en controles principales, foco visible y respeto por `prefers-reduced-motion`.

## Pruebas y limitaciones

Se deben ejecutar antes de publicar:
- Comprobación de enlaces y rutas con el sitio servido desde la ruta de proyecto `/analisis/`.
- Prueba en navegador móvil y escritorio.
- Revisión de traducciones ES/EN.
- Prueba de cada interacción, descarga de archivos y navegación lateral.
- Revisión de contraste y teclado.

La validación de sintaxis y estructura de archivos no equivale a una auditoría completa de accesibilidad ni a una prueba de navegador real.

## Publicar en GitHub Pages

1. Subir el contenido de esta carpeta al directorio raíz del repositorio `aitoretxea/analisis`, rama `main`, preservando cualquier archivo que se desee mantener.
2. En GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Confirmar que el workflow `.github/workflows/pages.yml` está habilitado y tiene permisos de escritura de Pages.
4. Esperar el despliegue exitoso y verificar `https://aitoretxea.github.io/analisis/`.

El paquete no realiza por sí solo la carga al repositorio ni habilita Pages.