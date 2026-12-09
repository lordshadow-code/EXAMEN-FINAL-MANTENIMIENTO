# EXAMEN-FINAL-MANTENIMIENTO
#  Cafetería UFPSO

##   INTEGRANTES Y ROLES

\\YEILYTH TATIANA GUERRERO TRIGOS\\ "0192845" 
**ROL**/ lider, analisis, diseño tecnico de la estructura visual y funcional junto con la arquitectura en figma, pdfs con argumentacion del proyecto, readme, organizacion, planteamiento de ideas, propuestas de mantenimiento pruebas y validacion 

\\ KAROL NATALIA OSPINO PACHECO\\ "0192700" 
**ROL**/ analista y planificador, aportador de ideas y planteamineto del problema, diseño de la solucion visual y su estructura en figma, documentador de la estructura estetica, organizacion y estructura de pdfs con la argumentacion actualizada, ajustes del readme e informes detallados.

\\JUAN PABLO OJEDA BECERRA\\ "0192845" 
**ROL**/ desarrollador, codigo html, estructura css, creador del repositorio y su despliegue, fusionador y adaptador de ideas y requisitos de navegacion html5 y css3, implementacion de tecnologias, y adaptabilidad para dispositivos wireframes 

\\JONATHAN MAX PAEZ\\ "0192848"  
**ROL**/ implementador, ajustes de codigo correccion de errores, mejorar css, mejorar estructura organizacional del proyecto en carpetas, implementando requisitos javaScript con funciomalidades optimizacion, organizacion y estructuracion activa de recursos.


Sitio web responsivo, desarrollado con enfoque mobile first, para la cafetería de la **Universidad Francisco de Paula Santander Ocaña (UFPSO)**, Norte de Santander, Colombia.

## URL DISEÑO TECNICO FIGMA:https:## 
https://www.figma.com/design/HFX8KQXDlPTrnwSqyzKge0/YEILYTH-TATIANA-GUERRERO-TRIGOS-s-team-library?node-id=3331-2&p=f&t=SL6bjK3sKTY79ASO-0

## URL DEL SITIO PUBLICADO:
https://lordshadow-code.github.io/EXAMEN-FINAL-MANTENIMIENTO/


# ☕ Cafetería UFPSO

> Una solución pensada para que los estudiantes universitarios vean qué hay disponible, pidan desde el celular y recojan sin hacer fila.

**Proyecto final de la asignatura Mantenimiento de Software**
Universidad Francisco de Paula Santander Ocaña (UFPSO) · Norte de Santander, Colombia



## 🎯 Objetivo de la landing page

La Cafetería UFPSO es un sitio web responsivo, desarrollado con enfoque **mobile first**, dirigido a los **estudiantes universitarios** del campus de la UFPSO en Ocaña.

**Problema que resuelve:** entre clase y clase el tiempo es corto y las filas en la cafetería lo hacen más corto. Además, el estudiante no sabe de antemano qué productos hay disponibles ni cuánto cuestan.

**Qué ofrece el sitio:**

- Consultar el menú del día con precios claros antes de llegar a la cafetería.
- Armar el pedido desde el celular y elegir la hora de recogida.
- Recoger en el mostrador sin hacer fila.
- Participar en la comunidad votando por nuevos sabores y enviando ideas.

>  **Prototipo de demostración:** el sitio no realiza cobros ni envía pedidos reales a la cafetería. Los votos, ideas y pedidos se manejan solo de forma local en el navegador.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
|---|---|
| **HTML5** | Estructura semántica (`main`, `section`, `header`, `nav`, `article`, `aside`) y atributos de accesibilidad (`aria-label`, `aria-live`, `aria-pressed`). |
| **CSS3** | Diseño responsivo con Flexbox, Grid, variables CSS (`:root`), media queries (`max-width: 650px`, `900px`, `min-width: 1500px`), animaciones y transiciones. |
| **JavaScript (vanilla)** | Navegación entre pantallas, filtros y búsqueda, carrito de compras, votaciones y notificaciones. Sin librerías externas. |
| **Figma** | Diseño técnico, arquitectura de la interfaz y wireframes. |
| **Git y GitHub** | Control de versiones y repositorio del proyecto. |
| **GitHub Pages** | Despliegue y publicación del sitio. |

---

##  Funcionalidades implementadas

El sitio funciona como una aplicación de una sola página con cinco secciones:

###  Inicio
- Saludo y producto destacado del día (*Un respiro bien frío*, café helado con acompañante).
- Sección "Los del parche" con productos destacados.
- Botones para añadir productos directamente al pedido.

###  Menú
- **Buscador** en tiempo real por nombre o ingrediente, que ignora tildes y mayúsculas.
- **Filtros por categoría:** Todo, Comidas, Bebidas, Desayunos, Calientes y Frías.
- Contador dinámico de productos visibles y mensaje cuando no hay resultados.
- Botón flotante con la cantidad de productos y el total del pedido.

### 🍳 Desayunos
- Selección del día de recogida (Hoy o Mañana).
- Selección de la hora (8:00, 8:30 o 9:00 a. m.).
- Selector de cantidad (de 1 a 10) con precio actualizado automáticamente.

### 🛒 Mi pedido
- Resumen del carrito con aumento y reducción de cantidades.
- Cálculo automático de subtotal y total.
- Horario de recogida sincronizado con la selección de Desayunos.
- Campo de nombre y método de pago (Nequi o Al recoger).
- Validaciones: avisa si el pedido está vacío o si falta el nombre.
- Confirmación con número de pedido (simulado).

### 💬 Comunidad
- Votación por el próximo sabor (Bowl de frutas, Wrap vegetariano, Smoothie de mango) con porcentajes que se actualizan en vivo.
- Formulario para enviar ideas de nuevos productos.
- Sección del equipo de la cafetería.

### ⚙️ Características generales
- **Diseño responsivo:** menú inferior tipo app en celular y barra de navegación superior en pantallas grandes.
- **Tema claro y oscuro:** botón disponible en la barra superior, con preferencia guardada en el navegador.
- Navegación por URL (`#menu`, `#checkout`, etc.) compatible con los botones atrás y adelante del navegador.
- Notificaciones tipo *toast* para dar retroalimentación al usuario.
- Accesibilidad: etiquetas ARIA, `aria-live` y botones con tamaño táctil adecuado.
- Carga optimizada de imágenes (`loading="lazy"`, `decoding="async"`).

---

##  Instrucciones para ejecutar el proyecto localmente

El proyecto **no requiere instalar dependencias** ni usar Node.js.

### Opción 1: abrir directamente
1. Clona el repositorio:
   ```bash
   git clone https://github.com/lordshadow-code/EXAMEN-FINAL-MANTENIMIENTO.git
   ```
2. Entra a la carpeta del proyecto:
   ```bash
   cd EXAMEN-FINAL-MANTENIMIENTO
   ```
3. Abre el archivo `index.html` en tu navegador (doble clic).

### Opción 2: con un servidor local 
- **Con VS Code:** instala la extensión *Live Server*, haz clic derecho sobre `index.html` y elige **Open with Live Server**.
- **Con Python:**
  ```bash
  python -m http.server 8000
  ```
  Luego visita `http://localhost:8000`.

---

## Estructura actualizada del proyecto

```
EXAMEN-FINAL-MANTENIMIENTO/
├── .github/
│   └── workflows/
│       └── pages.yml        # Despliegue automático en GitHub Pages
├── .vscode/
│   └── launch.json          # Configuración de ejecución en VS Code
├── assets/
│   ├── fonts/               # Tipografías del proyecto
│   └── img/                 # Imágenes (escudo, productos y equipo)
├── css/
│   └── styles.css           # Estilos y diseño responsivo
├── js/
│   └── script.js            # Lógica: navegación, carrito, filtros y votos
├── .gitignore               # Archivos excluidos del control de versiones
├── index.html               # Página principal
└── README.md                # Documentación del proyecto
```
---



## 📚 Informe técnico y documentación complementaria

La argumentación del proyecto, el planteamiento del problema, las propuestas de mantenimiento y las pruebas y validación están documentados en el informe técnico en PDF. Este contiene:

- Análisis del problema y justificación de la solución.
- Diseño de la arquitectura visual y funcional (Figma).
- Propuestas de mantenimiento del sitio.
- Pruebas y validación realizadas.

---

**Universidad Francisco de Paula Santander Ocaña · 2026**
