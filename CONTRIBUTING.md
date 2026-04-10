# 🤝 Guía de Contribución — TechZone

Gracias por ser parte del equipo de desarrollo de **TechZone**. Este documento establece las reglas y buenas prácticas que todos los integrantes deben seguir para mantener un flujo de trabajo organizado y colaborativo.

## 📌 Reglas Generales

1. **Nunca** hacer commits directamente en `main` o `develop`.
2. Todo cambio debe pasar por un **Pull Request (PR)** revisado por al menos un compañero.
3. Mantener el código limpio, comentado y bien indentado.
4. Comunicar al equipo antes de realizar cambios grandes o que afecten a otros módulos.

## 🔀 Flujo de Trabajo (GitFlow)

### Crear una rama feature

Siempre partir desde `develop`:

```bash
# Actualizar develop
git checkout develop
git pull origin develop

# Crear tu rama feature
git checkout -b feature/nombre-de-la-feature
```

### Trabajar en tu rama

```bash
# Hacer cambios y agregarlos
git add .
git commit -m "feat: descripción breve del cambio"

# Subir tu rama al remoto
git push origin feature/nombre-de-la-feature
```

### Crear un Pull Request

1. Ir al repositorio en GitHub.
2. Hacer clic en **"Compare & pull request"**.
3. Seleccionar `develop` como rama base.
4. Escribir un título claro y una descripción de los cambios.
5. Asignar al menos **1 revisor** del equipo.
6. Esperar la aprobación antes de hacer merge.

## 📝 Convención de Commits

Utilizamos **Conventional Commits** para mantener un historial claro:

| Prefijo | Uso | Ejemplo |
|---|---|---|
| `feat:` | Nueva funcionalidad | `feat: agregar barra de navegación` |
| `fix:` | Corrección de errores | `fix: corregir enlace roto en footer` |
| `style:` | Cambios de estilo (CSS) | `style: ajustar colores del header` |
| `docs:` | Cambios en documentación | `docs: actualizar README` |
| `refactor:` | Reestructuración de código | `refactor: simplificar lógica del carrito` |
| `chore:` | Tareas de mantenimiento | `chore: actualizar .gitignore` |

### Reglas para mensajes de commit

- Escribir en **español** e **imperativo**: "agregar", "corregir", "actualizar".
- Máximo **72 caracteres** en la primera línea.
- Si se necesita más detalle, dejar una línea en blanco y agregar el cuerpo del commit.

**Ejemplo completo:**
```
feat: agregar página de catálogo con filtros

- Se implementa la vista de catálogo con grid de productos
- Se agregan filtros por categoría usando JavaScript
- Se aplica diseño responsivo con Bootstrap
```

## 🔍 Revisión de Código (Code Review)

Cada Pull Request debe ser revisado antes de hacer merge. El revisor debe:

1. **Verificar funcionalidad:** ¿El código hace lo que dice el PR?
2. **Revisar estilo:** ¿Sigue las convenciones del proyecto?
3. **Probar localmente:** Descargar la rama y verificar que funciona.
4. **Dejar comentarios constructivos:** Sugerencias, mejoras o aprobación.

### Cómo revisar un PR

```bash
# Descargar la rama del compañero
git fetch origin
git checkout feature/rama-del-companero

# Probar los cambios localmente
# Abrir el archivo HTML correspondiente en el navegador
```

### Comentarios en los PRs

- Ser **respetuoso y constructivo**.
- Usar preguntas en lugar de órdenes: *"¿Consideraste usar flexbox aquí?"* en lugar de *"Está mal, usa flexbox"*.
- Marcar si el comentario es una **sugerencia**, **pregunta** o un **cambio requerido**.

## 📁 Estructura de Archivos

```
techzone/
├── index.html
├── pages/
│   ├── catalogo.html
│   ├── producto.html
│   ├── carrito.html
│   ├── contacto.html
│   └── about.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   └── carrito.js
└── img/
```

### Reglas de organización

- Cada página va en la carpeta `pages/`.
- Los estilos personalizados van en `css/styles.css`.
- Los scripts van en la carpeta `js/`.
- Las imágenes van en `img/`, optimizadas para web (máximo 500 KB por imagen).

## 🎨 Estándares de Código

### HTML
- Usar **indentación de 2 espacios**.
- Usar etiquetas semánticas: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
- Incluir atributos `alt` en todas las imágenes.

### CSS
- Usar **nombres de clase descriptivos** en español o inglés (consistente).
- Evitar estilos inline (`style="..."`).
- Organizar las propiedades: posición → tamaño → tipografía → colores → otros.

### JavaScript
- Usar `const` y `let`, nunca `var`.
- Nombrar funciones y variables de forma descriptiva.
- Comentar la lógica compleja.

## 🚨 Resolución de Conflictos

Si al hacer merge aparecen conflictos:

1. **No entrar en pánico.** Los conflictos son normales.
2. Comunicar al equipo qué archivos tienen conflicto.
3. Resolver los conflictos localmente, probando que todo funcione.
4. Hacer commit del merge y subir los cambios.

```bash
# Actualizar tu rama con los últimos cambios de develop
git checkout feature/tu-feature
git pull origin develop

# Si hay conflictos, resolverlos en el editor
# Luego:
git add .
git commit -m "fix: resolver conflictos con develop"
git push origin feature/tu-feature
```

## 📅 Flujo de Entregas

1. Cada integrante trabaja en su rama `feature/*`.
2. Al terminar, crea un **Pull Request** hacia `develop`.
3. Un compañero revisa y aprueba el PR.
4. Se hace merge a `develop`.
5. Cuando todas las features estén integradas, se crea una rama `release/1.0.0`.
6. Se hacen pruebas finales en `release/1.0.0`.
7. Se hace merge a `main` y se etiqueta la versión.

---

> **Recuerda:** El objetivo es aprender a trabajar en equipo con Git. La comunicación es clave. Si tienes dudas, pregunta al grupo antes de hacer cambios que afecten a otros.
