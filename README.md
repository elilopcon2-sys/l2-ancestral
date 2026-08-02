# 🌿 L2 Ancestral

**L2 Ancestral** es un e-commerce desarrollado con **React** para la comercialización de productos artesanales como velas, difusores, aromapoms y mochilas tejidas. La aplicación permite explorar productos, filtrarlos por categoría, visualizar sus detalles, seleccionar variantes, gestionar un carrito de compras y registrar órdenes en Firebase Firestore.

---

## ✨ Características

- 🏠 Página principal con Hero y categorías destacadas.
- 🛍️ Catálogo de productos obtenidos desde Firebase Firestore.
- 📂 Filtrado de productos por categorías.
- 📄 Vista de detalle de cada producto.
- 🎨 Selección de variantes (aromas y colores).
- 🛒 Carrito de compras mediante Context API.
- ➕ Agregar, eliminar y vaciar productos del carrito.
- 💰 Cálculo automático del subtotal y total de la compra.
- 📋 Formulario de checkout con validaciones.
- ☁️ Registro de órdenes en Firebase Firestore.
- 🔔 Notificaciones mediante React Toastify.
- 🖼️ Imágenes alojadas mediante CDN.
- 🎨 Diseño utilizando Tailwind CSS.

---

## 🚀 Tecnologías utilizadas

| Tecnología | Descripción |
|------------|-------------|
| React | Biblioteca para construir interfaces de usuario. |
| React Router DOM | Navegación entre páginas. |
| Firebase Firestore | Base de datos NoSQL para productos y órdenes. |
| Tailwind CSS | Framework de estilos utilitarios. |
| React Toastify | Notificaciones elegantes. |
| React Icons | Librería de iconos. |

---

## 📦 Dependencias

### React

https://react.dev/

```bash
npm install react react-dom
```

---

### React Router DOM

https://reactrouter.com/

```bash
npm install react-router-dom
```

---

### Firebase

https://firebase.google.com/docs

```bash
npm install firebase
```

---

### Tailwind CSS

https://tailwindcss.com/docs

```bash
npm install tailwindcss @tailwindcss/vite
```

---

### React Toastify

https://fkhadra.github.io/react-toastify/

```bash
npm install react-toastify
```

---

### React Icons

https://react-icons.github.io/react-icons/

```bash
npm install react-icons
```

---

## ⚙️ Instalación

Clona el repositorio:

```bash
git clone https://github.com/elilopcon2-sys/l2-ancestral.git
```

Ingresa al proyecto:

```bash
cd l2-ancestral
```

Instala las dependencias:

```bash
npm install
```

Ejecuta el proyecto:

```bash
npm run dev
```

---

## 🔥 Firebase

La aplicación utiliza **Firebase Firestore** para:

- Obtener los productos.
- Obtener las categorías.
- Registrar las órdenes de compra.

Es necesario crear un proyecto en Firebase y configurar las credenciales en el archivo correspondiente.

---

## 📁 Estructura del proyecto

```text
src
│
├── assets
├── components
│   ├── cart
│   ├── checkout
│   ├── home
│   ├── layout
│   └── products
│
├── containers
├── context
├── data
├── firebase
├── pages
├── services
├── App.jsx
├── index.css
└── main.jsx
```

---

## 🧠 Conceptos aplicados

- Componentes reutilizables.
- Props.
- Hooks (`useState`, `useEffect`, `useContext`).
- Context API.
- React Router.
- Renderizado condicional.
- Manejo de eventos.
- Formularios controlados.
- Consumo de Firebase Firestore.
- Persistencia de órdenes.
- Arquitectura por componentes.

---

## 🔗 Enlaces

**Repositorio:**  
https://github.com/elilopcon2-sys/l2-ancestral

**Demo:**  
https://l2-ancestral.vercel.app

## 👩‍💻 Autora

**Elizabeth López Conde**

Proyecto desarrollado como entrega final del curso de **React JS**, aplicando los conocimientos adquiridos sobre desarrollo de aplicaciones SPA, manejo de estado, navegación y persistencia de datos con Firebase.