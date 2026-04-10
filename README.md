# 🛒 TechZone — Tienda Online de Gadgets y Accesorios Tecnológicos

<p align="center">
  <img src="https://img.shields.io/badge/Estado-En%20Desarrollo-yellow" alt="Estado">
  <img src="https://img.shields.io/badge/Versi%C3%B3n-1.0.0-blue" alt="Versión">
  <img src="https://img.shields.io/badge/Licencia-MIT-green" alt="Licencia">
</p>

## 📋 Descripción

**TechZone** es un mini e-commerce desarrollado como proyecto académico para la materia de **Manejo y Configuración de Software** en la Universidad Técnica de Ambato (FISEI). El sitio web simula una tienda online de gadgets y accesorios tecnológicos, implementado con HTML, CSS, JavaScript y Bootstrap.

El objetivo principal del proyecto es aplicar buenas prácticas de control de versiones y colaboración utilizando **Git** y el modelo **GitFlow**.

## 🚀 Características

- Página de inicio con banner promocional y productos destacados
- Catálogo de productos con filtros por categoría
- Vista de detalle de producto con especificaciones
- Carrito de compras funcional (front-end)
- Página de contacto y formulario
- Sección "Sobre Nosotros"
- Diseño responsivo (mobile-first)

## 🛠️ Tecnologías Utilizadas

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura del sitio |
| CSS3 | Estilos y diseño responsivo |
| JavaScript | Interactividad y lógica del carrito |
| Bootstrap 5 | Framework CSS para componentes y grid |
| Git | Control de versiones |
| GitHub | Repositorio remoto y colaboración |

## 📁 Estructura del Proyecto

```
techzone/
├── index.html              # Página principal
├── pages/
│   ├── catalogo.html       # Catálogo de productos
│   ├── producto.html       # Detalle de producto
│   ├── carrito.html        # Carrito de compras
│   ├── contacto.html       # Página de contacto
│   └── about.html          # Sobre nosotros
├── css/
│   └── styles.css          # Estilos personalizados
├── js/
│   ├── main.js             # Scripts generales
│   └── carrito.js          # Lógica del carrito
├── img/                    # Imágenes del sitio
├── README.md
├── CONTRIBUTING.md
└── .gitignore
```

## 🔀 Modelo de Ramas (GitFlow)

Este proyecto sigue el modelo **GitFlow** para el manejo de ramas:

| Rama | Propósito |
|---|---|
| `main` | Versión estable y lista para producción |
| `develop` | Rama de integración para desarrollo |
| `feature/*` | Nuevas funcionalidades (una por integrante) |
| `release/*` | Preparación de versiones para producción |
| `hotfix/*` | Correcciones urgentes en producción |

### Ramas Feature del Equipo

- `feature/navbar-footer` — Navegación y pie de página
- `feature/hero-home` — Página de inicio y banner principal
- `feature/catalogo` — Página de catálogo de productos
- `feature/producto-detalle` — Vista de detalle de producto
- `feature/carrito` — Carrito de compras
- `feature/contacto-about` — Páginas de contacto y sobre nosotros

## ⚙️ Instalación y Uso

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/techzone.git
   ```

2. Cambiar a la rama de desarrollo:
   ```bash
   cd techzone
   git checkout develop
   ```

3. Abrir `index.html` en tu navegador o usar Live Server en VS Code.

## 👥 Equipo de Desarrollo

| Integrante | Rol | Rama |
|---|---|---|
| Integrante 1 | Navegación y Footer | `feature/navbar-footer` |
| Integrante 2 | Home y Hero | `feature/hero-home` |
| Integrante 3 | Catálogo | `feature/catalogo` |
| Integrante 4 | Detalle de Producto | `feature/producto-detalle` |
| Integrante 5 | Carrito de Compras | `feature/carrito` |
| Integrante 6 | Contacto y About | `feature/contacto-about` |

## 📄 Licencia

Este proyecto es de uso académico para la Universidad Técnica de Ambato — FISEI.

---

<p align="center">
  <strong>Universidad Técnica de Ambato — FISEI</strong><br>
  Carrera de Software — Manejo y Configuración de Software<br>
  2026
</p>
