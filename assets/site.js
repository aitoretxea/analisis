(() => {
  'use strict';

  const translations = {
    es: {
      common: {
        skip: 'Saltar al contenido', brandline: 'PATRIMONIO FAMILIAR · ENFOQUE HUMANO Y MULTIDISCIPLINARIO', menu: 'Menú',
        nav_approach: 'Enfoque', nav_areas: 'Ámbitos', nav_services: 'Servicios', nav_reflections: 'Reflexiones', nav_library: 'Biblioteca',
        nav_tools: 'Herramientas', nav_contact: 'Contacto', footer_sources: 'Fuentes', disclaimer: 'Contenido informativo y pedagógico. No constituye asesoría legal, tributaria ni financiera.',
        back_top: 'Volver arriba ↑', dock_home: 'Inicio', edge1: 'Enfoque', edge2: 'Servicios', edge3: 'Recursos', edge4: 'Contacto',
        home: 'Inicio', library: 'Biblioteca', language: 'Idioma', footer_phrase: 'Una plataforma de reflexión y conocimiento sobre patrimonio en sentido amplio.'
      },
      home: {
        page_title:'Aitoretxea — Patrimonio, continuidad y conocimiento',
        hero_eyebrow:'PATRIMONIO FAMILIAR · ENFOQUE HUMANO Y MULTIDISCIPLINARIO', hero_h1a:'Comprender lo que recibimos.', hero_h1b:'Cuidar lo que continúa.',
        hero_lede:'El patrimonio no se agota en los bienes. También comprende derechos, conocimientos, memoria, cultura y vínculos que requieren ser identificados, comprendidos y transmitidos.',
        hero_cta1:'Conocer nuestro enfoque', hero_cta2:'Explorar la biblioteca', hero_caption:'Rigor profesional', hero_caption2:'Perspectiva multidisciplinaria', hero_caption3:'Discreción y ética',
        section_approach:'NUESTRA PERSPECTIVA', intro_eyebrow:'UNA MIRADA INTEGRAL', intro_title:'El patrimonio tiene más de una dimensión.',
        intro_lead:'En Aitoretxea SpA entendemos el patrimonio como un conjunto de bienes, derechos, participaciones, conocimientos, expresiones culturales, memorias y capacidades, cuya gestión exige una mirada humana y multidisciplinaria.',
        intro_body:'Cada elemento puede tener valor económico, jurídico, histórico, social o identitario. La tarea consiste en distinguir su naturaleza: algunos se administran, otros se documentan, conservan, protegen o transmiten. No todo valor es reducible a una cifra ni todo vínculo constituye un activo transferible.',
        intro_link:'Leer nuestra mirada editorial <span aria-hidden="true">↗</span>', interlude_eyebrow:'PATRIMONIO · TIEMPO · CONTINUIDAD', interlude_credit:'Torre de San Francisco, Santiago · Marcosgahona · CC BY-SA 3.0', casa_credit:'Casa Colorada, Santiago · Alberto beaudroit · CC BY-SA 4.0',
        interlude_quote:'“Cuidar el patrimonio es comprender su historia y decidir con responsabilidad qué queremos transmitir.”',
        interlude_small:'Una perspectiva que vincula conocimiento técnico con una mirada humana.',
        section_areas:'ÁMBITOS DE TRABAJO Y REFLEXIÓN', areas_title:'Una realidad patrimonial. <em>Múltiples dimensiones.</em>',
        areas_intro:'Abordamos las preguntas patrimoniales desde perspectivas complementarias, sin confundir valor cultural, titularidad jurídica y valor económico.',
        area1_title:'Patrimonio familiar y sucesorio', area1_text:'Administración de bienes, herencias, continuidad y planificación sucesoria.',
        area2_title:'Derechos y estructuras', area2_text:'Derechos hereditarios, societarios, asociativos y formas de participación.',
        area3_title:'Patrimonio cultural e histórico', area3_text:'Memoria, arquitectura, conservación y expresiones materiales e inmateriales.',
        area4_title:'Genealogía y memoria', area4_text:'Archivos, genealogías, estirpes, raíces y continuidad de la memoria.',
        area5_title:'Herramientas y métodos', area5_text:'Instrumentos pedagógicos para ordenar antecedentes y preguntas.',
        area6_title:'Dimensión humana y social', area6_text:'Relaciones, acuerdos y condiciones de salud, educación, vivienda y vulnerabilidad familiar y comunitaria.', area_more:'Explorar <b aria-hidden="true">↗</b>',
        section_services:'ÁREAS DE ATENCIÓN', services_eyebrow:'SOLUCIONES PATRIMONIALES', services_title:'Acompañar la gestión y continuidad del patrimonio.', services_intro:'La descripción institucional de Aitoretxea identifica estas áreas de trabajo y orienta su misión hacia una gestión responsable, ética y sostenible del legado familiar. Su alcance concreto depende de la materia, los antecedentes y la colaboración profesional que requiera cada situación.', service1_title:'Administración de bienes raíces patrimoniales', service1_text:'Organización y gestión responsable de activos inmobiliarios de carácter patrimonial.', service2_title:'Planificación sucesoria', service2_text:'Análisis y preparación de decisiones para la continuidad y transmisión del patrimonio.', service3_title:'Gobernanza familiar y corporativa', service3_text:'Estructuras, acuerdos y criterios para ordenar la toma de decisiones y las relaciones entre titulares.', service4_title:'Mediación y resolución colaborativa', service4_text:'Facilitación de procesos de diálogo y búsqueda de soluciones constructivas ante diferencias.', services_note:'El enfoque multidisciplinario considera colaboración con especialistas de ámbitos jurídicos, financieros y sociales, según el asunto. Aitoretxea y Asociados se identifica como sociedad activa de servicios profesionales que complementa esta misión. La información de esta página no reemplaza la evaluación profesional de cada caso.', section_approach2:'CÓMO ABORDAMOS LA COMPLEJIDAD', method_title:'Conocimiento técnico. <em>Comprensión humana.</em>',
        method_intro:'Un enfoque multidisciplinario permite observar la misma situación desde sus dimensiones jurídicas, económicas, organizacionales y sociales.',
        method1_title:'Comprender', method1_text:'Identificar bienes, derechos, titulares, relaciones y circunstancias relevantes.',
        method2_title:'Ordenar', method2_text:'Construir una visión documentada y distinguir hechos, riesgos, límites y alternativas.',
        method3_title:'Coordinar', method3_text:'Facilitar el diálogo entre perspectivas profesionales y personas involucradas.',
        method4_title:'Proyectar', method4_text:'Considerar administración, gobernanza, conservación y transmisión responsable.',
        method_note:'La colaboración con especialistas se articula según las necesidades de cada materia. No se presume un equipo interno ni una prestación regulada que no haya sido acreditada.',
        section_knowledge:'CONOCIMIENTO ABIERTO', knowledge_eyebrow:'BIBLIOTECA · REFLEXIONES · HERRAMIENTAS',
        knowledge_title:'Ideas para comprender. <em>Recursos para ordenar.</em>', knowledge_intro:'Un espacio para estudiar conceptos, revisar documentos y convertir preguntas complejas en una ruta de análisis.',
        feature_label:'DOCUMENTO DESTACADO · V.0', feature_title:'Blindaje patrimonial, gobernanza corporativa y planificación sucesoria en Chile',
        feature_text:'Documento comparativo sobre estructuras societarias, gobernanza y planificación sucesoria en Chile.',
        feature_link:'Consultar documento original <span aria-hidden="true">↗</span>', feature_note:'La V.0 se conserva sin reescritura. Su contenido jurídico y tributario no ha sido validado ni actualizado.',
        reflections_label:'CUADERNO EDITORIAL', reflections_title:'Reflexiones', reflections_text:'Líneas de pensamiento sobre patrimonio, herencia, cultura, memoria y dimensión humana.',
        reflections_link:'Explorar reflexiones <span aria-hidden="true">↗</span>', tools_label:'RECURSO INTERACTIVO', tools_title:'Mapa preliminar del patrimonio',
        tools_text:'Un checklist para identificar dimensiones que conviene investigar y documentar.', tools_link:'Abrir herramienta <span aria-hidden="true">↗</span>',
        source_link_text:'¿Quieres conocer la base documental y los límites de esta plataforma?', source_link:'Ver fuentes y criterios editoriales ↗',
        contact_eyebrow:'CONVERSAR CON CRITERIO', contact_title:'Las preguntas patrimoniales importantes merecen una mirada completa.',
        contact_text:'Conoce la propuesta institucional de Aitoretxea y sigue sus publicaciones en LinkedIn.', contact_cta:'Visitar Aitoretxea en LinkedIn',
        footer_phrase:'Una plataforma de reflexión y conocimiento sobre patrimonio en sentido amplio.'
      },
      library: {
        page_title:'Biblioteca y análisis — Aitoretxea',
        eyebrow:'BIBLIOTECA · ANÁLISIS', title:'Documentos para comprender estructuras y decisiones patrimoniales.',
        lead:'Materiales de reflexión y análisis. Cada documento debe leerse atendiendo a su fecha, fuentes, alcance y advertencias específicas.',
        note:'Nota editorial: los contenidos son informativos y pedagógicos. No constituyen asesoría jurídica, tributaria ni financiera. Las normas, criterios administrativos y circunstancias de cada caso deben verificarse antes de adoptar decisiones.',
        v0tag:'VERSIÓN ORIGINAL · V.0', v0title:'Blindaje patrimonial, gobernanza corporativa y planificación sucesoria en Chile',
        v0text:'Compendio comparativo sobre estructura societaria, gobernanza, continuidad y planificación sucesoria en Chile. Se conserva el HTML original, con sus interacciones y contenido, sin reescritura; el documento fuente está en español.',
        state:'Estado:', v0state:'documento base conservado; requiere revisión jurídica y normativa independiente.', open_v0:'Abrir documento original ↗',
        v1tag:'PROPUESTA EDITORIAL · NO APROBADA', v1title:'Sociedades, protección patrimonial y continuidad familiar — V.1',
        v1text:'Propuesta de evolución editorial para mejorar trazabilidad de fuentes, precisión conceptual, accesibilidad y cautelas sobre el alcance de la protección patrimonial.',
        v1state:'borrador de trabajo. No sustituye ni modifica la V.0.', open_v1:'Consultar propuesta V.1 ↗',
        nexttag:'LÍNEA EDITORIAL · EN DESARROLLO', next1:'Gobernanza de patrimonios familiares',
        next1text:'Marco de preguntas sobre toma de decisiones, representación, continuidad, documentación y acuerdos entre titulares y coherederos.',
        next2:'Patrimonio material e inmaterial', next2text:'Una aproximación a bienes, derechos, memorias, cultura, pertenencia y participación, distinguiendo valor social de titularidad jurídica.',
        notpublished:'Contenido no publicado: requiere investigación y fuentes específicas.', footnote:'Las líneas editoriales en desarrollo no deben interpretarse como investigaciones concluidas.'
      },
      reflections: {
        page_title:'Reflexiones — Aitoretxea',
        eyebrow:'CUADERNO DE REFLEXIÓN', title:'El patrimonio también se piensa, se narra y se transmite.',
        lead:'Un espacio editorial para explorar las dimensiones económicas, jurídicas, históricas, culturales y humanas del patrimonio.',
        l1:'MARCO CONCEPTUAL', t1:'Más allá de los bienes: una mirada amplia del patrimonio', p1:'Bienes y derechos conviven con memoria, conocimientos, cultura, vínculos y formas de participación. Comprenderlos exige distinguir sus valores y regímenes jurídicos.', status1:'Ensayo introductorio · En desarrollo editorial',
        l2:'GOBERNANZA', t2:'La herencia indivisa como desafío de coordinación', p2:'Una comunidad hereditaria puede reunir titulares con necesidades, capacidades y expectativas diferentes. La documentación y la gobernanza importan tanto como la identificación de activos.',
        l3:'CULTURA Y MEMORIA', t3:'Conservar también es transmitir', p3:'El patrimonio histórico no se limita a monumentos: puede incluir arquitectura cotidiana, memoria urbana y huellas materiales de una comunidad.',
        l4:'MÉTODO', t4:'La discreción como parte de la calidad profesional', p4:'La experiencia puede convertirse en conocimiento útil sin exponer historias privadas. El rigor está en la solución, no en la exhibición del caso.',
        status4:'Principio editorial', notice:'Los textos indicados como “en desarrollo” son líneas editoriales propuestas, no investigaciones concluidas ni afirmaciones históricas verificadas.', cms_note:'Este sitio no incorpora un CMS ni un panel para publicar artículos. Las publicaciones se incorporan mediante actualización editorial de los archivos del sitio o del repositorio.'
      },
      tools: {
        page_title:'Herramientas — Aitoretxea',
        eyebrow:'HERRAMIENTAS PEDAGÓGICAS', title:'Ordenar las preguntas es el primer paso para comprender.',
        lead:'Recursos de autoexploración que ayudan a estructurar antecedentes. No evalúan jurídicamente una situación ni sustituyen asesoría profesional.',
        map_title:'Mapa preliminar de un patrimonio', map_intro:'Marca las dimensiones que podrían estar presentes en una situación. El resultado es un recordatorio de ámbitos a investigar, no una valoración del patrimonio.',
        progress_zero:'0 de 8 dimensiones identificadas', progress_n:'{n} de 8 dimensiones identificadas', reset:'Reiniciar mapa', download:'Descargar resumen',
        note:'Importante: marcar una dimensión no acredita titularidad, existencia, valor económico, transferibilidad ni protección legal. Cada elemento exige identificar documentos, titulares, normas aplicables y circunstancias.',
        questions_title:'Preguntas que conviene formular', q1:'Identificación', q1p:'¿Qué bienes, derechos, documentos, conocimientos o vínculos forman parte de la realidad que se analiza?',
        q2:'Titularidad', q2p:'¿Quién es titular? ¿Existe comunidad, indivisión, cesión, representación, usufructo, adjudicación o restricción?',
        q3:'Documentación', q3p:'¿Qué registros, títulos, contratos, inscripciones o fuentes históricas permiten verificar lo anterior?',
        q4:'Continuidad', q4p:'¿Qué mecanismos de administración, gobernanza, conservación o transmisión son pertinentes?',
        dims:['Bienes inmuebles y muebles','Derechos económicos y financieros','Derechos hereditarios y sucesorios','Participaciones societarias o asociativas','Marcas, propiedad intelectual y otros intangibles','Patrimonio histórico, cultural o documental','Genealogía, memoria e identidad','Vínculos comunitarios y participación colectiva'],
        export_title:'MAPA PRELIMINAR DEL PATRIMONIO', export_empty:'Ninguna', export_note:'Herramienta pedagógica. No acredita titularidad ni constituye asesoría legal, tributaria o financiera.'
      },
      sources: {
        page_title:'Fuentes y criterios editoriales — Aitoretxea',
        eyebrow:'FUENTES Y TRAZABILIDAD', title:'Qué respalda este sitio. Qué permanece pendiente.',
        lead:'Esta página separa las fuentes que informan el contenido institucional de las referencias utilizadas únicamente como inspiración de diseño.',
        trace_title:'Registro de fuentes y estado de verificación',
        trace_intro:'La información se clasifica por su origen. Una autodescripción institucional o un directorio comercial no equivale a una certificación oficial ni acredita por sí solo la prestación efectiva de cada servicio.',
        trace1:'HTML institucional recibido en esta actualización', trace1d:'Documento completo de NotebookLM recibido el 26 de noviembre de 2026. Se conserva una copia exacta descargable. Es una fuente de trabajo que reúne contenido y declaraciones; no constituye verificación independiente de sus afirmaciones.',
        trace2:'LinkedIn — página de empresa', trace2d:'Fuente institucional primaria para la descripción y los veinte ámbitos de especialidad autodeclarados. Los campos y servicios se presentan como declaraciones de la empresa, no como auditoría de ejecución o habilitaciones.',
        trace3:'LinkedIn — perfil complementario', trace3d:'Fuente complementaria. No sustituye a la página de empresa para describir a la persona jurídica.',
        trace4:'Servicio de Impuestos Internos (SII)', trace4d:'Se revisaron materiales oficiales generales sobre información tributaria, nóminas y actividades económicas. No se obtuvo un certificado individual completo y actualizado de Aitoretxea SpA. Por ello, RUT, inicio de actividades, código y régimen indicados por directorios secundarios permanecen sujetos a confirmación oficial.',
        trace5:'ChilePymes — fuente secundaria', trace5d:'La investigación previa registró razón social, RUT, tipo societario, estado, fecha de inicio 09/03/2024, código 949909, régimen Pro Pyme 14D y domicilio informado en Los Lagos (Región de Los Ríos). También aparecían cero trabajadores y tramo de ventas 1. No es certificado oficial ni necesariamente información vigente.',
        trace6:'JobAdvisor — fuente secundaria', trace6d:'La ficha consultada asociaba la sociedad a Lo Barnechea, Región Metropolitana. La diferencia con el domicilio informado por ChilePymes no quedó resuelta; no se presenta una dirección legal vigente.',
        trace7:'Dun & Bradstreet — directorio secundario', trace7d:'Apareció una asociación de la entidad a Valdivia en un directorio. Esta clasificación no permite determinar por sí sola el objeto social ni el domicilio legal.',
        trace8:'Computrabajo — publicación laboral', trace8d:'Una oferta atribuida a Aitoretxea incluía una autodescripción sobre gestión patrimonial, financiera y obra social y un encargo puntual de tramitación judicial sucesoria. Es evidencia contextual de una publicación, no prueba independiente del catálogo completo de servicios.',
        trace9:'V.0 — documento de biblioteca', trace9d:'El HTML de “Blindaje Patrimonial, Gobernanza Corporativa y Planificación Sucesoria en Chile” se conserva en la biblioteca como fuente original. Su contenido jurídico y tributario no ha sido validado ni actualizado para publicación como asesoría profesional.',
        trace_caveat:'Discrepancias abiertas: domicilio; actividad económica y objeto social; dotación informada en directorios frente a métricas de LinkedIn; relación jurídica entre Aitoretxea SpA y Aitoretxea y Asociados; alcance y habilitación de prestaciones especializadas; vigencia registral y tributaria. No se deben convertir estos datos en afirmaciones categóricas.',
        section1:'Fuentes institucionales y documentales', source1:'Perfil institucional de Aitoretxea SpA en LinkedIn', source1d:'Descripción institucional del perfil de empresa y del perfil complementario de LinkedIn compartida para este proyecto. Incluye la gestión del legado familiar, administración de bienes raíces patrimoniales, planificación sucesoria, gobernanza familiar/corporativa, mediación y un enfoque multidisciplinario. Son autodescripciones institucionales, no una verificación independiente de resultados o alcance de cada servicio.<br><a href="https://www.linkedin.com/company/aitoretxea-spa/" target="_blank" rel="noopener noreferrer">LinkedIn Aitoretxea SpA ↗</a>',
        source2:'Documento fuente V.0 aportado para la biblioteca', source2d:'“Blindaje Patrimonial, Gobernanza Corporativa y Planificación Sucesoria en Chile”. El HTML original se mantiene preservado byte a byte en la carpeta de la V.0; la versión web incorpora un adaptador de compatibilidad fuera del original.',
        source3:'Sistema visual del documento V.0', source3d:'Paleta, tipografías y recursos editoriales documentados en el propio HTML: marfil, azul noche, verde, latón, Libre Caslon Text e Inter.',
        photo_section:'Créditos de imágenes y licencias del prototipo anterior', photo1:'Torre de la Iglesia de San Francisco, Santiago', photo1d:'Fotografía de Marcosgahona, 2012. Licencia Creative Commons Atribución-CompartirIgual 3.0 (CC BY-SA 3.0). Se enlaza a la ficha de Wikimedia Commons y a la licencia.<br><a href="https://commons.wikimedia.org/wiki/File:Torre_Iglesia_San_Francisco_,_Santiago_de_Chile.JPG" target="_blank" rel="noopener noreferrer">Ficha de la fotografía ↗</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">Licencia CC BY-SA 3.0 ↗</a>', photo2:'Casa Colorada, Santiago', photo2d:'Fotografía de Alberto beaudroit, 2008. Licencia Creative Commons Atribución-CompartirIgual 4.0 (CC BY-SA 4.0). Se enlaza a la ficha de Wikimedia Commons y a la licencia.<br><a href="https://commons.wikimedia.org/wiki/File:Casa_Colorada_-_211.JPG" target="_blank" rel="noopener noreferrer">Ficha de la fotografía ↗</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">Licencia CC BY-SA 4.0 ↗</a>', photo3:'Imagen principal', photo3d:'Fotografía editorial original generada para esta versión. Es ilustrativa y no representa un inmueble real asociado a Aitoretxea.', section2:'Referencias de diseño consultadas', design1:'Doetsch Grether — caso de diseño de Kevin Benz', design1d:'Referencia de composición editorial, espacio en blanco, fotografía cálida y tono pausado. No se reutilizan sus textos ni recursos gráficos.',
        design2:'Virdaris — caso de Electric Sheep', design2d:'Referencia de estructura editorial y jerarquía tipográfica para un servicio de family office. No se copian elementos de marca.',
        design3:'Phoenix7 Wealth Management — caso de Beta Werkz', design3d:'Referencia de tono institucional sobrio, navegación clara y expresión visual discreta.',
        section3:'Vacíos y límites identificados', gap1:'Logotipo oficial: no se encontró un archivo vectorial o raster independiente entre las fuentes revisadas. La “A” del sitio es una firma tipográfica provisional, no un logo oficial.',
        gap2:'Contacto: no se proporcionó correo, teléfono, dirección ni endpoint de formularios. Por ello, el sitio dirige a la página institucional de LinkedIn y no simula un formulario.',
        gap3:'Validación jurídica: el contenido legal y tributario de la V.0 no fue auditado ni actualizado. La V.1 es una propuesta editorial separada, no una opinión jurídica validada.',
        gap4:'Privacidad: no se publican antecedentes particulares de herencias, coherederos, inmuebles ni circunstancias familiares reservadas.',
        section4:'Criterio editorial', criteria:'Cada afirmación institucional se mantiene dentro del alcance de la fuente disponible. Los contenidos en preparación están rotulados como tales; los elementos visuales de referencia no se presentan como hechos sobre Aitoretxea.',
        linked:'Abrir LinkedIn ↗', backlib:'Volver a la biblioteca ↗'
      },
      v1: {
        page_title:'Propuesta V.1 — Aitoretxea',
        eyebrow:'DOCUMENTO DE TRABAJO · V.1', title:'Sociedades, protección patrimonial y continuidad familiar.',
        lead:'Propuesta de mejora editorial y técnica sobre el documento V.0. No es una opinión legal ni una versión validada para publicación profesional.',
        state:'Estado: propuesta no aprobada. La V.0 permanece íntegra y separada. Esta página no la reemplaza.',
        objective:'Objetivo de la revisión', objectivep:'Convertir el compendio comparativo en una guía más trazable, pedagógica y jurídicamente prudente, distinguiendo las reglas legales, las cláusulas estatutarias, los pactos privados, las consecuencias tributarias y los riesgos que dependen de los hechos de cada caso.',
        improvements:'Mejoras propuestas',
        m1:'Fuentes verificables', m1p:'Incorporar referencias normativas primarias, artículos concretos, enlaces oficiales, fecha de revisión y notas de vigencia. Separar legislación, jurisprudencia, doctrina y criterios administrativos.',
        m2:'Matriz de afirmaciones', m2p:'Clasificar cada afirmación como regla legal, regla supletoria, cláusula posible, práctica habitual, hipótesis o advertencia. Eliminar expresiones absolutas cuando el resultado dependa de estatutos o circunstancias.',
        m3:'Comparación societaria', m3p:'Revisar por separado constitución, administración, transferencia de participaciones, fallecimiento, incapacidad, embargo, ingreso de herederos, disolución y liquidación para Ltda., SpA y EIRL.',
        m4:'Protección patrimonial sin promesas', m4p:'Explicar que la responsabilidad limitada no equivale a inmunidad frente a acreedores, fraude, simulación, garantías personales, acciones revocatorias, normas tributarias ni levantamiento del velo cuando proceda.',
        m5:'Tributación y valoración', m5p:'Actualizar las referencias a Ley 16.271, Ley sobre Impuesto a la Renta, Código Tributario y criterios del SII. No presentar porcentajes, exenciones o sanciones sin contexto, fecha y cita oficial.',
        m6:'Accesibilidad y herramientas', m6p:'Mejorar navegación por teclado, etiquetas de controles, contraste, lectura móvil, exportación local y explicación de que simuladores y checklists son orientativos y no producen diagnósticos legales.',
        rules:'Reglas editoriales para aprobar V.1',
        rule1:'No publicar recomendaciones categóricas de vehículo societario sin diagnóstico jurídico y tributario.',
        rule2:'Indicar fecha de corte y jurisdicción en cada sección normativa.',
        rule3:'Conservar la trazabilidad de las fuentes y marcar vacíos de evidencia.',
        rule4:'Diferenciar la sociedad, los accionistas, los coherederos y las masas hereditarias.',
        rule5:'No sugerir que derechos de una herencia pertenecen a la sociedad si no han sido adjudicados o aportados válidamente.',
        rule6:'Evitar promesas de “blindaje” absoluto; explicar riesgos, límites y excepciones.', backv0:'Volver a la V.0 original ↗'
      }
    },
    en: {
      common: {
        skip: 'Skip to content', brandline: 'FAMILY PATRIMONY · HUMAN AND MULTIDISCIPLINARY APPROACH', menu: 'Menu',
        nav_approach: 'Approach', nav_areas: 'Areas', nav_services: 'Services', nav_reflections: 'Perspectives', nav_library: 'Library',
        nav_tools: 'Tools', nav_contact: 'Contact', footer_sources: 'Sources', disclaimer: 'Informational and educational content. It does not constitute legal, tax or financial advice.',
        back_top: 'Back to top ↑', dock_home: 'Home', edge1: 'Approach', edge2: 'Services', edge3: 'Resources', edge4: 'Contact',
        home: 'Home', library: 'Library', language: 'Language', footer_phrase: 'A platform for reflection and knowledge on patrimony in its broadest sense.'
      },
      home: {
        page_title:'Aitoretxea — Patrimony, continuity and knowledge',
        hero_eyebrow:'FAMILY PATRIMONY · HUMAN AND MULTIDISCIPLINARY APPROACH', hero_h1a:'Understand what we receive.', hero_h1b:'Care for what continues.',
        hero_lede:'Patrimony goes beyond assets. It also encompasses rights, knowledge, memory, culture and relationships that need to be identified, understood and passed on.',
        hero_cta1:'Discover our approach', hero_cta2:'Explore the library', hero_caption:'Professional rigour', hero_caption2:'Multidisciplinary perspective', hero_caption3:'Discretion and ethics',
        section_approach:'OUR PERSPECTIVE', intro_eyebrow:'A HOLISTIC VIEW', intro_title:'Patrimony has more than one dimension.',
        intro_lead:'At Aitoretxea SpA, we understand patrimony as a set of assets, rights, holdings, knowledge, cultural expressions, memories and capabilities, whose management calls for a human and multidisciplinary perspective.',
        intro_body:'Each element may hold economic, legal, historical, social or identity-related value. The task is to distinguish its nature: some elements are managed, while others are documented, preserved, protected or transmitted. Not every form of value can be reduced to a figure, and not every relationship constitutes a transferable asset.',
        intro_link:'Read our editorial perspective <span aria-hidden="true">↗</span>', interlude_eyebrow:'PATRIMONY · TIME · CONTINUITY', interlude_credit:'San Francisco Church tower, Santiago · Marcosgahona · CC BY-SA 3.0', casa_credit:'Casa Colorada, Santiago · Alberto beaudroit · CC BY-SA 4.0',
        interlude_quote:'“Caring for patrimony means understanding its history and deciding responsibly what we wish to pass on.”',
        interlude_small:'A perspective connecting technical knowledge with a human outlook.',
        section_areas:'AREAS OF WORK AND REFLECTION', areas_title:'One patrimonial reality. <em>Many dimensions.</em>',
        areas_intro:'We approach patrimonial questions from complementary perspectives, without confusing cultural value, legal ownership and economic value.',
        area1_title:'Family and succession patrimony', area1_text:'Asset administration, inheritances, continuity and succession planning.',
        area2_title:'Rights and structures', area2_text:'Inheritance, corporate and associative rights, and forms of participation.',
        area3_title:'Cultural and historical heritage', area3_text:'Memory, architecture, conservation, and tangible and intangible expressions.',
        area4_title:'Genealogy and memory', area4_text:'Archives, genealogies, lineages, roots and the continuity of memory.',
        area5_title:'Tools and methods', area5_text:'Educational instruments to organise background information and questions.',
        area6_title:'Human and social dimension', area6_text:'Relationships, agreements, and the health, education, housing and vulnerability contexts of families and communities.', area_more:'Explore <b aria-hidden="true">↗</b>',
        section_services:'AREAS OF FOCUS', services_eyebrow:'PATRIMONIAL SOLUTIONS', services_title:'Supporting patrimonial management and continuity.', services_intro:'Aitoretxea’s institutional description identifies these areas of work and frames its mission around responsible, ethical and sustainable stewardship of family legacy. Their specific scope depends on the subject, background information and professional collaboration required in each situation.', service1_title:'Administration of patrimonial real estate', service1_text:'Organisation and responsible management of real estate assets held as patrimony.', service2_title:'Succession planning', service2_text:'Analysis and preparation of decisions concerning the continuity and transmission of patrimony.', service3_title:'Family and corporate governance', service3_text:'Structures, agreements and criteria to organise decision-making and relationships among holders.', service4_title:'Mediation and collaborative resolution', service4_text:'Facilitating dialogue and the search for constructive solutions when differences arise.', services_note:'The multidisciplinary approach may involve specialists in legal, financial and social fields, depending on the matter. Aitoretxea y Asociados is identified as an active professional-services company that complements this mission. This page does not replace a professional assessment of any particular case.', section_approach2:'HOW WE ADDRESS COMPLEXITY', method_title:'Technical knowledge. <em>Human understanding.</em>',
        method_intro:'A multidisciplinary approach makes it possible to examine the same situation through its legal, economic, organisational and social dimensions.',
        method1_title:'Understand', method1_text:'Identify assets, rights, holders, relationships and relevant circumstances.',
        method2_title:'Organise', method2_text:'Build a documented view and distinguish facts, risks, limits and alternatives.',
        method3_title:'Coordinate', method3_text:'Facilitate dialogue across professional perspectives and among the people involved.',
        method4_title:'Plan ahead', method4_text:'Consider administration, governance, conservation and responsible transmission.',
        method_note:'Specialist collaboration is arranged according to the needs of each matter. The site does not imply an in-house team or a regulated service that has not been evidenced.',
        section_knowledge:'OPEN KNOWLEDGE', knowledge_eyebrow:'LIBRARY · PERSPECTIVES · TOOLS',
        knowledge_title:'Ideas to understand. <em>Resources to organise.</em>', knowledge_intro:'A place to study concepts, review documents and turn complex questions into a structured path of analysis.',
        feature_label:'FEATURED DOCUMENT · V.0', feature_title:'Asset protection, corporate governance and succession planning in Chile',
        feature_text:'Comparative document on corporate structures, governance and succession planning in Chile.',
        feature_link:'View original document <span aria-hidden="true">↗</span>', feature_note:'V.0 is preserved without rewriting. Its legal and tax content has not been validated or updated.',
        reflections_label:'EDITORIAL NOTEBOOK', reflections_title:'Perspectives', reflections_text:'Lines of thought on patrimony, inheritance, culture, memory and the human dimension.',
        reflections_link:'Explore perspectives <span aria-hidden="true">↗</span>', tools_label:'INTERACTIVE RESOURCE', tools_title:'Preliminary patrimony map',
        tools_text:'A checklist to identify dimensions worth investigating and documenting.', tools_link:'Open the tool <span aria-hidden="true">↗</span>',
        source_link_text:'Would you like to understand the documentary basis and limits of this platform?', source_link:'View sources and editorial standards ↗',
        contact_eyebrow:'START A CONVERSATION', contact_title:'Important patrimonial questions deserve a complete perspective.',
        contact_text:'Learn about Aitoretxea’s institutional approach and follow its publications on LinkedIn.', contact_cta:'Visit Aitoretxea on LinkedIn',
        footer_phrase:'A platform for reflection and knowledge on patrimony in its broadest sense.'
      },
      library: {
        page_title:'Library and analysis — Aitoretxea',
        eyebrow:'LIBRARY · ANALYSIS', title:'Documents to understand patrimonial structures and decisions.',
        lead:'Materials for reflection and analysis. Each document should be read in light of its date, sources, scope and specific caveats.',
        note:'Editorial note: content is informational and educational. It does not constitute legal, tax or financial advice. Applicable rules, administrative criteria and the circumstances of each case must be verified before decisions are made.',
        v0tag:'ORIGINAL VERSION · V.0', v0title:'Asset protection, corporate governance and succession planning in Chile',
        v0text:'Comparative compendium on corporate structure, governance, continuity and succession planning in Chile. The original HTML, including its interactions and content, is preserved without rewriting; the source document is in Spanish.',
        state:'Status:', v0state:'source document preserved; independent legal and regulatory review is required.', open_v0:'Open original document ↗',
        v1tag:'EDITORIAL PROPOSAL · NOT APPROVED', v1title:'Companies, asset protection and family continuity — V.1',
        v1text:'Proposed editorial evolution to improve source traceability, conceptual precision, accessibility and caveats about the scope of asset protection.',
        v1state:'working draft. It does not replace or amend V.0.', open_v1:'Review V.1 proposal ↗',
        nexttag:'EDITORIAL TOPIC · IN DEVELOPMENT', next1:'Family patrimony governance',
        next1text:'A framework of questions about decision-making, representation, continuity, documentation and agreements among holders and co-heirs.',
        next2:'Tangible and intangible patrimony', next2text:'An approach to assets, rights, memories, culture, belonging and participation, distinguishing social value from legal ownership.',
        notpublished:'Not published: specific research and sources are still required.', footnote:'Topics in development should not be treated as completed research.'
      },
      reflections: {
        page_title:'Perspectives — Aitoretxea',
        eyebrow:'REFLECTION NOTEBOOK', title:'Patrimony is also thought about, narrated and passed on.',
        lead:'An editorial space exploring the economic, legal, historical, cultural and human dimensions of patrimony.',
        l1:'CONCEPTUAL FRAMEWORK', t1:'Beyond assets: a broader view of patrimony', p1:'Assets and rights coexist with memory, knowledge, culture, relationships and forms of participation. Understanding them requires distinguishing their values and legal regimes.',
        status1:'Introductory essay · In editorial development',
        l2:'GOVERNANCE', t2:'Undivided inheritance as a coordination challenge', p2:'An estate community may bring together holders with different needs, capabilities and expectations. Documentation and governance matter as much as asset identification.',
        l3:'CULTURE AND MEMORY', t3:'Preservation is also transmission', p3:'Historical heritage is not limited to monuments: it may include everyday architecture, urban memory and the material traces of a community.',
        l4:'METHOD', t4:'Discretion as part of professional quality', p4:'Experience can become useful knowledge without exposing private stories. Rigour lies in the solution, not in displaying the case.',
        status4:'Editorial principle', notice:'Items marked “in development” are proposed editorial topics, not completed research or verified historical claims.', cms_note:'This site does not include a CMS or an article publishing dashboard. New posts are added by updating the website or repository files through an editorial change.'
      },
      tools: {
        page_title:'Tools — Aitoretxea',
        eyebrow:'EDUCATIONAL TOOLS', title:'Organising the questions is the first step to understanding.',
        lead:'Self-exploration resources that help structure background information. They do not legally assess a situation or replace professional advice.',
        map_title:'Preliminary patrimony map', map_intro:'Select the dimensions that may be present in a situation. The result is a reminder of areas to investigate, not a valuation of the patrimony.',
        progress_zero:'0 of 8 dimensions identified', progress_n:'{n} of 8 dimensions identified', reset:'Reset map', download:'Download summary',
        note:'Important: selecting a dimension does not establish ownership, existence, economic value, transferability or legal protection. Each element requires identifying documents, holders, applicable rules and circumstances.',
        questions_title:'Questions worth asking', q1:'Identification', q1p:'Which assets, rights, documents, knowledge or relationships form part of the situation being analysed?',
        q2:'Ownership', q2p:'Who holds title? Is there co-ownership, undivided ownership, assignment, representation, usufruct, adjudication or restriction?',
        q3:'Documentation', q3p:'Which records, titles, contracts, registrations or historical sources can verify the above?',
        q4:'Continuity', q4p:'Which administration, governance, conservation or transmission mechanisms may be relevant?',
        dims:['Real estate and movable assets','Economic and financial rights','Inheritance and succession rights','Corporate or associative holdings','Trademarks, intellectual property and other intangibles','Historical, cultural or documentary heritage','Genealogy, memory and identity','Community ties and collective participation'],
        export_title:'PRELIMINARY PATRIMONY MAP', export_empty:'None', export_note:'Educational tool. It does not establish ownership or constitute legal, tax or financial advice.'
      },
      sources: {
        page_title:'Sources and editorial standards — Aitoretxea',
        eyebrow:'SOURCES AND TRACEABILITY', title:'What supports this site. What remains open.',
        lead:'This page separates sources informing the institutional content from references used solely as design inspiration.',
        trace_title:'Source register and verification status',
        trace_intro:'Information is classified by origin. An institutional self-description or business directory is not an official certificate and does not by itself prove the actual delivery of every service.',
        trace1:'Institutional HTML received in this update', trace1d:'Complete NotebookLM document received on 26 November 2026. An exact copy is preserved for download. It is a working source compiling content and declarations; it is not independent verification of its claims.',
        trace2:'LinkedIn — company page', trace2d:'Primary institutional source for the description and twenty self-declared areas of specialization. Services are presented as company declarations, not as an audit of delivery or professional authorizations.',
        trace3:'LinkedIn — complementary profile', trace3d:'Complementary source. It does not replace the company page when describing the legal entity.',
        trace4:'Chilean Internal Revenue Service (SII)', trace4d:'General official materials on tax information, lists, and economic activities were reviewed. No complete, current individual certificate for Aitoretxea SpA was obtained. Therefore, tax ID, start date, activity code, and tax regime listed by secondary directories remain subject to official confirmation.',
        trace5:'ChilePymes — secondary source', trace5d:'Earlier research recorded the company name, tax ID, corporate type, status, start date 9 March 2024, code 949909, Pro Pyme 14D regime, and an address in Los Lagos (Los Ríos Region). It also listed zero employees and sales tier 1. This is not an official certificate and may not be current.',
        trace6:'JobAdvisor — secondary source', trace6d:'The listing associated the company with Lo Barnechea, Metropolitan Region. The difference from the address reported by ChilePymes remains unresolved; no current legal address is asserted.',
        trace7:'Dun & Bradstreet — secondary directory', trace7d:'A directory associated the entity with Valdivia. This classification alone cannot establish its corporate purpose or legal address.',
        trace8:'Computrabajo — job posting', trace8d:'A posting attributed to Aitoretxea included a self-description related to patrimonial, financial, and social work, and a specific succession-related court filing assignment. It is contextual evidence of a posting, not independent proof of the full service catalogue.',
        trace9:'V.0 — library document', trace9d:'The HTML “Asset Protection, Corporate Governance and Succession Planning in Chile” is preserved in the library as the original source. Its legal and tax content has not been validated or updated for publication as professional advice.',
        trace_caveat:'Open discrepancies: address; economic activity and corporate purpose; employee figures in directories versus LinkedIn metrics; legal relationship between Aitoretxea SpA and Aitoretxea y Asociados; scope and authorization of specialized services; current registry and tax status. These data must not be turned into categorical claims.',
        section1:'Institutional and documentary sources', source1:'Aitoretxea SpA institutional profile on LinkedIn', source1d:'Description from Aitoretxea’s company profile and complementary LinkedIn profile, shared for this project. It refers to family legacy management, patrimonial real estate administration, succession planning, family/corporate governance, mediation and a multidisciplinary approach. These are institutional self-descriptions, not independent verification of outcomes or the scope of each service.<br><a href="https://www.linkedin.com/company/aitoretxea-spa/" target="_blank" rel="noopener noreferrer">Aitoretxea SpA on LinkedIn ↗</a>',
        source2:'V.0 source document supplied for the library', source2d:'“Asset Protection, Corporate Governance and Succession Planning in Chile”. The original HTML is preserved byte for byte in the V.0 folder; the web version uses a compatibility adapter outside the original source.',
        source3:'Visual system documented in V.0', source3d:'Palette, typography and editorial resources documented in the HTML itself: ivory, midnight blue, green, brass, Libre Caslon Text and Inter.',
        photo_section:'Photographic credits and licences', photo1:'San Francisco Church tower, Santiago', photo1d:'Photograph from the previous visual prototype; not used on the current institutional homepage. By Marcosgahona, 2012. Creative Commons Attribution-ShareAlike 3.0 (CC BY-SA 3.0). Links to the Wikimedia Commons file page and licence are provided.<br><a href="https://commons.wikimedia.org/wiki/File:Torre_Iglesia_San_Francisco_,_Santiago_de_Chile.JPG" target="_blank" rel="noopener noreferrer">Image file page ↗</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0 licence ↗</a>', photo2:'Casa Colorada, Santiago', photo2d:'Photograph from the previous visual prototype; not used on the current institutional homepage. By Alberto beaudroit, 2008. Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0). Links to the Wikimedia Commons file page and licence are provided.<br><a href="https://commons.wikimedia.org/wiki/File:Casa_Colorada_-_211.JPG" target="_blank" rel="noopener noreferrer">Image file page ↗</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0 licence ↗</a>', photo3:'Hero image', photo3d:'Original photographic image generated for this site. It is illustrative and does not depict a real property associated with Aitoretxea.', section2:'Design references consulted', design1:'Doetsch Grether — Kevin Benz design case study', design1d:'Reference for editorial composition, whitespace, warm photography and an unhurried tone. No copy or graphic assets are reused.',
        design2:'Virdaris — Electric Sheep case study', design2d:'Reference for editorial structure and typographic hierarchy in a family-office context. No brand elements are copied.',
        design3:'Phoenix7 Wealth Management — Beta Werkz case study', design3d:'Reference for restrained institutional tone, clear navigation and discreet visual expression.',
        section3:'Identified gaps and limitations', gap1:'Official logo: no standalone vector or raster logo file was found in the reviewed sources. The “A” used on this site is a provisional typographic signature, not an official logo.',
        gap2:'Contact: no email, phone number, address or form endpoint was provided. The site therefore links to the institutional LinkedIn page and does not simulate a form.',
        gap3:'Legal validation: the legal and tax content of V.0 has not been audited or updated. V.1 is a separate editorial proposal, not a validated legal opinion.',
        gap4:'Privacy: private details about inheritances, co-heirs, properties and family circumstances are not published.',
        section4:'Editorial standard', criteria:'Each institutional statement is kept within the scope of its available source. Content under preparation is labelled as such; design references are not presented as facts about Aitoretxea.',
        linked:'Open LinkedIn ↗', backlib:'Back to the library ↗'
      },
      v1: {
        page_title:'V.1 proposal — Aitoretxea',
        eyebrow:'WORKING DOCUMENT · V.1', title:'Companies, asset protection and family continuity.',
        lead:'Proposed editorial and technical improvements to source document V.0. This is neither a legal opinion nor a version validated for professional publication.',
        state:'Status: proposal not approved. V.0 remains intact and separate. This page does not replace it.',
        objective:'Purpose of the review', objectivep:'Turn the comparative compendium into a more traceable, educational and legally cautious guide, distinguishing legal rules, bylaw provisions, private agreements, tax consequences and risks that depend on the facts of each case.',
        improvements:'Proposed improvements',
        m1:'Verifiable sources', m1p:'Add primary legal references, specific provisions, official links, review dates and currency notes. Separate legislation, case law, doctrine and administrative criteria.',
        m2:'Claims matrix', m2p:'Classify each claim as a legal rule, default rule, possible clause, common practice, hypothesis or warning. Remove absolute statements where outcomes depend on bylaws or circumstances.',
        m3:'Corporate comparison', m3p:'Review incorporation, administration, transfer of interests, death, incapacity, attachment, admission of heirs, dissolution and liquidation separately for Ltda., SpA and EIRL structures.',
        m4:'Asset protection without promises', m4p:'Explain that limited liability does not mean immunity from creditors, fraud, sham transactions, personal guarantees, avoidance actions, tax rules or veil piercing where applicable.',
        m5:'Taxation and valuation', m5p:'Update references to Law 16.271, income tax legislation, the Tax Code and SII criteria. Do not state rates, exemptions or penalties without context, date and an official citation.',
        m6:'Accessibility and tools', m6p:'Improve keyboard navigation, control labels, contrast, mobile reading, local export and explanations that simulations and checklists are indicative and do not produce legal diagnoses.',
        rules:'Editorial rules for approving V.1',
        rule1:'Do not publish categorical recommendations about corporate vehicles without legal and tax assessment.',
        rule2:'State the cut-off date and jurisdiction in every legal section.',
        rule3:'Preserve source traceability and flag gaps in evidence.',
        rule4:'Distinguish the company, shareholders, co-heirs and estate assets.',
        rule5:'Do not imply estate rights belong to the company unless they have been validly adjudicated or contributed.',
        rule6:'Avoid promises of absolute “asset protection”; explain risks, limits and exceptions.', backv0:'Return to original V.0 ↗'
      }
    }
  };

  const page = document.body.dataset.page || 'home';
  const common = key => translations[currentLang].common[key];
  let currentLang = 'es';

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'es';
    const dict = {...translations[currentLang].common, ...(translations[currentLang][page] || {})};
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.dataset.i18nAria;
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.setAttribute('aria-label', dict[key]);
    });
    document.querySelectorAll('.language-switch button').forEach(btn => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    try { localStorage.setItem('aitoretxea-language', currentLang); } catch (_) { /* Storage may be disabled. */ }
    if (page === 'tools') buildChecklist();
    updateProgress();
  }

  function buildChecklist() {
    const root = document.querySelector('#checks');
    if (!root) return;
    const checked = new Set([...root.querySelectorAll('input:checked')].map(el => el.value));
    root.innerHTML = '';
    const labels = translations[currentLang].tools.dims;
    labels.forEach((label, i) => {
      const row = document.createElement('label');
      row.className = 'checkline';
      const input = document.createElement('input');
      input.type = 'checkbox'; input.value = String(i); input.checked = checked.has(String(i));
      const text = document.createElement('span'); text.textContent = label;
      row.append(input, text); root.append(row);
    });
  }

  function getSelectedDimensions() {
    const labels = translations[currentLang].tools.dims;
    return [...document.querySelectorAll('#checks input:checked')].map(input => labels[Number(input.value)]);
  }

  function updateProgress() {
    if (page !== 'tools') return;
    const total = 8;
    const selected = document.querySelectorAll('#checks input:checked').length;
    const progress = document.querySelector('#progress');
    const text = document.querySelector('#progressText');
    if (progress) progress.style.width = `${selected / total * 100}%`;
    if (text) {
      const template = translations[currentLang].tools.progress_n;
      text.textContent = selected === 0 ? translations[currentLang].tools.progress_zero : template.replace('{n}', String(selected));
    }
  }

  document.querySelectorAll('.language-switch button').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  const menuButton = document.querySelector('.menu-toggle');
  if (menuButton) {
    const nav = document.querySelector('#main-nav');
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
    }));
  }

  const checksRoot = document.querySelector('#checks');
  if (checksRoot) {
    checksRoot.addEventListener('change', updateProgress);
    document.querySelector('#reset')?.addEventListener('click', () => {
      checksRoot.querySelectorAll('input').forEach(input => { input.checked = false; }); updateProgress();
    });
    document.querySelector('#download')?.addEventListener('click', () => {
      const strings = translations[currentLang].tools;
      const chosen = getSelectedDimensions();
      const content = `${strings.export_title}\n\n${currentLang === 'es' ? 'Dimensiones marcadas:' : 'Selected dimensions:'}\n${chosen.length ? chosen.map(item => `• ${item}`).join('\n') : strings.export_empty}\n\n${strings.export_note}`;
      const url = URL.createObjectURL(new Blob([content], {type: 'text/plain;charset=utf-8'}));
      const a = document.createElement('a'); a.href = url; a.download = currentLang === 'es' ? 'mapa-preliminar-patrimonio.txt' : 'preliminary-patrimony-map.txt';
      document.body.append(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  let saved = 'es';
  try { saved = localStorage.getItem('aitoretxea-language') || 'es'; } catch (_) { /* Storage may be disabled. */ }
  buildChecklist();
  applyLanguage(saved);
})();