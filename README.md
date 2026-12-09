# EXAMEN-FINAL-MANTENIMIENTO
# ☕ Cafetería UFPSO

Sitio web responsivo, desarrollado con enfoque mobile first, para la cafetería de la **Universidad Francisco de Paula Santander Ocaña (UFPSO)**, Norte de Santander, Colombia.

> **Tu pausa, tu momento.** Pide. Recoge. Sigue.

---

## 📌 Descripción del proyecto

**Cafetería UFPSO** es una landing page con el propósito de presentar la **PROPUESTA: SISTEMA CAFETERÍA UFPSO**, una solución pensada para que los estudiantes universitarios vean qué hay disponible, pidan desde el celular y recojan sin hacer fila.

El enfoque del proyecto es de **mantenimiento**: que el cliente nunca pierda tiempo, siempre sepa qué hay disponible y compre ordenado y rápido.

### 1. Problema desde el cliente

#### 1.1 Clientes insatisfechos porque no conocen la disponibilidad de productos

- El cliente hace fila, llega a caja y le dicen "ya no hay".
- Pierde tiempo, se frustra y se va sin comprar.
- No hay forma de saber antes qué hay y qué no hay.
- Esto genera mala reputación de la cafetería dentro de la universidad.

**Solución desde mantenimiento:**

- Pantalla / tablero de disponibilidad en tiempo real en la entrada y en el celular.
- Menú digital que se actualiza solo: si se acaba un producto, desaparece o sale como "Agotado".
- Alertas de mantenimiento preventivo: revisión diaria de inventario, neveras, vitrinas y máquinas antes de abrir.
- Mantenimiento de la experiencia: orden, limpieza, señalización clara de filas y tiempos de espera visibles.

**Cómo lo resuelve la landing page:** el menú muestra cuántas unidades quedan ("12 disponibles"), cuándo se actualizó ("Actualizado hace 1 min") y marca los productos agotados como **"Agotada por hoy"**, sin permitir añadirlos al pedido.

#### 1.2 Aglomeración y desorden al comprar

- Todos llegan a la misma hora (descanso entre clases) y se forma un cuello de botella.
- No hay turnos, no hay pedido anticipado y todos preguntan lo mismo en caja.
- El cliente pierde 15-20 minutos solo para comprar un café.

**Solución desde mantenimiento:**

- Sistema de pedidos anticipados: el cliente pide desde el celular y recoge con su código.
- Sistema de turnos / colas ordenadas: número de turno en pantalla.
- Mantenimiento de flujo: definir zona de pedido, zona de espera y zona de entrega para que no se crucen.
- Mantenimiento de equipos: que las 2 cajas, la impresora de tickets y el datáfono siempre funcionen, sin fallas en hora pico.

**Cómo lo resuelve la landing page:** el estudiante arma su pedido, elige la hora de recogida, paga (Nequi o al recoger) y recibe su **número de pedido** para retirarlo en el mostrador de pedidos, sin hacer fila.

> **En resumen:** que el cliente nunca pierda tiempo, siempre sepa qué hay disponible y compre ordenado y rápido.

---

## 👥 Integrantes

| Nombre | Rol |
|--------|-----|
| Yeilyth Tatiana Guerrero Trigos | Diseño figma / Desarrollo pdf sdlc, README.md |
| _ Juan Pablo Ojeda Becerra  |  implementacion /Codigo html / css |
| _ Karol Natalia Ospino Pacheco:0192700 | Diseño / ideas, |
| _Nombre del integrante 3_ | _Rol_ |



---

## 🎯 Objetivo de la landing page

Ofrecer a la comunidad estudiantil de la UFPSO una interfaz móvil **innovadora, atractiva y fácil de entender**, donde puedan:

- Consultar un **menú siempre actualizado**, con la disponibilidad de cada producto a la vista.
- **Pedir con anticipación y recoger sin hacer fila.**
- Filtrar los productos por **tipo (comidas o bebidas) y por temperatura (calientes o frías)**.
- Apartar desayunos para el día y la hora que prefieran.
- Conocer los nuevos sabores, **votar por el próximo producto** y proponer sus propias ideas.
- Conocer y agradecer al equipo que está a cargo de la cafetería.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|-----------|-----|
| **Figma** | Diseño de la interfaz y prototipo móvil (iPhone 13/14) |
| **Visual Studio Code** | Editor de código |
| **HTML5** | Estructura de la página |
| **CSS3** | Estilos, diseño responsive (Flexbox / Grid) |
| **JavaScript** | Interactividad: filtros, búsqueda, pedido, votación y navegación |
| **Git y GitHub** | Control de versiones y repositorio |
| **GitHub Pages / Netlify** | Publicación del sitio web |

---

##  Funcionalidades

Secciones de la página (navegación principal: **Inicio, Menú, Desayunos, Comunidad y Mi pedido**):

###  Inicio
- Mensaje de bienvenida "Tu pausa, tu momento" con indicador **"Menú al día"**.
- Destacado del día (por ejemplo, café helado + almohábana).
- Sección **"Los del parche"** con los productos favoritos, su temperatura y unidades disponibles.
- Acceso a la votación de nuevos sabores.

###  Menú
- Buscador de productos o ingredientes.
- Filtros por **Todo / Comidas / Bebidas** y por **Todas / Calientes / Frías**.
- Etiqueta de temperatura y **unidades disponibles** en cada producto.
- Indicador **"Actualizado hace 1 min"**.
- Productos agotados marcados como **"Agotada por hoy"** y bloqueados para el pedido.
- Resumen del pedido con total en pesos colombianos (COP).

###  Desayunos
- Desayuno de la casa con descripción, precio y aviso de alergias.
- Contador de **desayunos restantes**.
- Reserva por **día (hoy o mañana)** y **hora de recogida**, con selector de cantidad.

###  Pedido (checkout)
- Resumen de productos con cantidades.
- **Recogida sin hacer fila** en el mostrador de pedidos, con hora de recogida editable.
- Nombre del cliente y método de pago: **Nequi** o **al recoger**.
- Subtotal y total a pagar; el número de pedido se muestra al completar el pago.
- Verificación de disponibilidad antes de confirmar.

###  Comunidad
- **Nuevo lanzamiento** destacado (por ejemplo, la soda de maracuyá).
- **Votación** del próximo producto (un voto por estudiante) con resultados en porcentaje.
- Formulario para **enviar una idea** de producto.
- Sección **"Detrás de cada pausa"** para reconocer al equipo de la cafetería.



---

##  Instrucciones para ejecutar el proyecto localmente

### Requisitos previos

- Un navegador web moderno (Chrome, Edge, Firefox o Safari).
- (Opcional) [Visual Studio Code](https://code.visualstudio.com/) con la extensión **Live Server**.
- (Opcional) [Git](https://git-scm.com/) para clonar el repositorio.

### Opción 1: Abrir directamente

1. Descarga el proyecto como `.zip` y descomprímelo, o clónalo con Git:
   ```bash
   git clone https://github.com/TU-USUARIO/cafeteria-ufpso.git
   ```
2. Entra a la carpeta del proyecto:
   ```bash
   cd cafeteria-ufpso
   ```
3. Haz doble clic en `index.html` para abrirlo en tu navegador.

### Opción 2: Con Live Server (recomendada)

1. Abre la carpeta del proyecto en **VS Code**.
2. Instala la extensión **Live Server** (Ritwick Dey).
3. Haz clic derecho sobre `index.html` y elige **Open with Live Server**.
4. El sitio se abrirá en `http://127.0.0.1:5500`.

### Ver la versión móvil

1. Con el sitio abierto, presiona `F12` para abrir las herramientas de desarrollo.
2. Activa el **modo dispositivo** (`Ctrl + Shift + M`).
3. Selecciona **iPhone 13 / 14** (390 × 844 px).

### Estructura del proyecto              *************revissar***************

```
cafeteria-ufpso/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── img/
└── README.md
```

---

## 🔗 Enlaces

- 🎨 **Diseño en Figma:** [Ver prototipo](https://www.figma.com/design/HFX8KQXDlPTrnwSqyzKge0/YEILYTH-TATIANA-GUERRERO-TRIGOS-s-team-library?node-id=3331-2&t=D3Osqa56fY6dIOpZ-1)
- 🌐 **Sitio publicado:** https://lordshadow-code.github.io/EXAMEN-FINAL-MANTENIMIENTO/

## Publicación en GitHub Pages

El workflow [pages.yml](.github/workflows/pages.yml) publica el sitio automáticamente cada vez que se envían cambios a `main`. También se puede iniciar manualmente desde **Actions → Deploy static site to GitHub Pages → Run workflow**.

Para que la publicación funcione, verifica en **Settings → Pages** que la fuente de publicación sea **GitHub Actions**. En **Actions**, espera a que el workflow termine con estado **Success**; después, los cambios estarán disponibles en el enlace del sitio publicado.

---

## 📄 Licencia

Proyecto académico desarrollado para la Universidad Francisco de Paula Santander Ocaña (UFPSO).