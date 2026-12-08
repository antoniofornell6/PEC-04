# Portafolio de Antonio Fornell

Sitio web estático multipágina para presentar el perfil profesional, proyectos digitales y editoriales, y opciones de contacto de Antonio Fornell. El proyecto está construido con HTML, CSS y JavaScript nativos.

## Estructura del proyecto

```text
PEC-04/
├── index.html              # Inicio: presentación, servicios y proyectos destacados
├── digital.html            # Proyectos digitales y galerías con ampliación de imágenes
├── edit.html               # Página de diseño editorial
├── about.html              # Perfil profesional y enlace al CV
├── contact.html            # Información y vista de contacto
├── css/
│   ├── index.css
│   ├── digital.css
│   ├── edit.css
│   ├── about.css
│   └── contact.css         # Hoja de estilos asociada a cada página
├── js/
│   ├── index.js            # Interacciones de navegación reutilizadas
│   ├── digital.js          # Navegación y lightboxes de proyectos
│   ├── about.js            # Interacciones de navegación
│   └── contact.js          # Interacciones de navegación
├── assets/                 # Imágenes, iconos sociales y CV en PDF
└── .vscode/                # Configuración del editor
```

## Arquitectura

- **Presentación:** cada archivo HTML representa una página independiente y enlaza su hoja CSS. La navegación usa enlaces entre documentos, por lo que cambiar de sección carga otra página.
- **Estilos:** `css/` contiene una hoja por página. Los estilos de cabecera, navegación, contenido y pie se repiten entre hojas; no hay una hoja global compartida.
- **Interactividad:** los scripts se cargan con `defer`. `js/index.js` controla el menú desplegable y el estado visual de los enlaces. `js/digital.js` añade a esas interacciones la apertura y el cierre de ampliaciones de imágenes (lightboxes).
- **Contenido estático:** las imágenes y el CV se sirven desde `assets/`. Las tipografías de Google Fonts se solicitan externamente cuando hay conexión.
- **Ejecución:** basta con servir la carpeta como archivos estáticos desde un servidor web o abrir `index.html` en un navegador. No hay comandos de instalación, compilación o pruebas definidos en el repositorio.

### Relación entre páginas y recursos

```mermaid
flowchart LR
    Browser["Navegador"]
    Home["index.html"]
    Digital["digital.html"]
    Editorial["edit.html"]
    About["about.html"]
    Contact["contact.html"]
    CSS["css/*.css"]
    JS["js/*.js"]
    Assets["assets/*"]
    Fonts["Google Fonts"]

    Browser --> Home
    Home --> Digital
    Home --> Editorial
    Home --> About
    Home --> Contact
    Home -. carga .-> CSS
    Digital -. carga .-> CSS
    Editorial -. carga .-> CSS
    About -. carga .-> CSS
    Contact -. carga .-> CSS
    Home -. carga .-> JS
    Digital -. carga .-> JS
    About -. carga .-> JS
    Contact -. carga .-> JS
    Home -. recursos .-> Assets
    Digital -. recursos .-> Assets
    About -. recursos .-> Assets
    Contact -. recursos .-> Assets
    Home -. tipografías externas .-> Fonts
```

## Flujo de usuario

La página de inicio sirve como punto de entrada. Desde la navegación común o desde las tarjetas de proyectos destacados se accede a las secciones disponibles. El menú superpuesto se abre con el botón «Contenido» en las páginas que lo incluyen.

```mermaid
flowchart TD
    Start["Abrir el portafolio"] --> Home["Inicio"]
    Home --> Choose{"¿Qué quiere consultar?"}
    Choose -->|Proyectos digitales| Digital["Diseño digital"]
    Choose -->|Proyectos editoriales| Editorial["Diseño editorial"]
    Choose -->|Perfil profesional| About["Sobre mí"]
    Choose -->|Contacto| Contact["Contacto"]
    Home --> Menu["Abrir menú de contenido"]
    Menu --> Choose
    Digital --> Gallery{"Seleccionar una imagen"}
    Gallery -->|Sí| Lightbox["Ver imagen ampliada"]
    Lightbox -->|Cerrar| Digital
    Gallery -->|No| Digital
    Editorial --> Home
    About -->|Descargar CV| CV["Abrir PDF del CV"]
    About --> Home
    Contact -->|Correo o redes sociales| External["Abrir aplicación o enlace externo"]
    Contact --> Home
    Digital --> Home
```

### Interacción de las galerías digitales

En `digital.html`, las imágenes de los proyectos Renault y Pixar abren su lightbox correspondiente. El control «Cerrar» oculta la ampliación y devuelve al usuario a la galería.

```mermaid
sequenceDiagram
    actor Usuario
    participant Pagina as digital.html
    participant Script as js/digital.js
    participant Estilos as css/digital.css

    Usuario->>Pagina: Selecciona una imagen
    Pagina->>Script: Evento click
    Script->>Estilos: Añade la clase isVisible al lightbox
    Estilos-->>Usuario: Muestra la imagen ampliada
    Usuario->>Pagina: Pulsa «Cerrar»
    Pagina->>Script: Evento click
    Script->>Estilos: Quita la clase isVisible
    Estilos-->>Usuario: Vuelve a la galería
```

## Estado funcional observado

- `edit.html` contiene la navegación y el pie de página, pero su elemento `<main>` está vacío de momento. La intención es que sea exactamente igual que `digital.html` pero con proyectos diferentes.
- `contact.html` presenta campos dibujados como elementos visuales, no un formulario HTML; no hay envío de mensajes implementado.
- La navegación móvil y los lightboxes se implementan mediante clases CSS alternadas por JavaScript.
- 