# App Gastos Hormiga

Segundo entregable del Proyecto Integrador: aplicación React funcional para registro, login, rutas protegidas y gestión de gastos hormiga.

## Funcionalidades implementadas

- Registro de usuario con `nombres`, `tipoDocumento`, `documento` y `edad`.
- Inicio de sesión usando el número de documento registrado.
- Persistencia simulada con `localStorage`.
- Rutas públicas y privadas usando `react-router-dom`.
- Protección de vistas privadas con el componente `ProtectedRoute`.
- Cierre de sesión.
- Registro de gastos con `valor`, `descripcion`, `fecha` y `categoria`.
- Visualización dinámica de gastos usando `.map()`.
- Flujo de información entre componentes usando Props.
- Manejo de sesión global usando Context API.
- Datos simulados centralizados en la carpeta `services/`.
- Validaciones visuales para evitar formularios vacíos.

## Tecnologías

- React
- Vite
- React Router DOM
- JavaScript
- CSS modularizado en carpeta `styles/`
- LocalStorage para persistencia simulada

## Instalación

```bash
npm install
npm run dev
```

Luego abre la URL que muestra Vite en la terminal, normalmente:

```bash
http://localhost:5173
```

## Mapa de rutas

| Ruta | Página | Tipo | Descripción |
|---|---|---|---|
| `/` | Home | Pública | Página inicial del proyecto |
| `/register` | Register | Pública | Registro de usuarios |
| `/login` | Login | Pública | Inicio de sesión por documento |
| `/dashboard` | Dashboard | Privada | Registro y listado de gastos |
| `/profile` | Profile | Privada | Información del usuario autenticado |
| `*` | NotFound | Pública | Página 404 |

## Protección de rutas

La aplicación usa el componente `ProtectedRoute` para validar si existe un usuario autenticado en el contexto global.

Si el usuario intenta entrar manualmente a una ruta privada como `/dashboard` o `/profile` sin haber iniciado sesión, el sistema lo redirige automáticamente a `/login`.

```jsx
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
```

## Flujo de información

### Context

`AuthContext.jsx` centraliza la sesión del usuario y expone:

- `user`
- `isAuthenticated`
- `register()`
- `login()`
- `logout()`

### Props

El componente `Dashboard` mantiene el estado de los gastos y los envía hacia los componentes hijos:

```jsx
<ExpenseForm onAddExpense={handleAddExpense} />
<ExpenseList expenses={expenses} />
```

`ExpenseList` recibe los gastos por props y los envía a `ExpenseCard`.

## Arquitectura del proyecto

```txt
src/
├── components/
│   ├── Navbar.jsx
│   ├── ExpenseCard.jsx
│   ├── ExpenseList.jsx
│   ├── ExpenseForm.jsx
│   └── ProtectedRoute.jsx
│
├── context/
│   └── AuthContext.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── Profile.jsx
│   └── NotFound.jsx
│
├── routes/
│   └── AppRouter.jsx
│
├── services/
│   ├── userService.js
│   └── expenseService.js
│
├── styles/
│   └── global.css
│
├── App.jsx
└── main.jsx
```

## Carpeta services

La carpeta `services/` contiene los datos simulados y funciones de persistencia local.

Esto permite que en el siguiente momento del proyecto se puedan reemplazar los datos locales por consumo de API real usando `useEffect` y llamadas asíncronas.

## Validaciones

Los formularios no procesan datos vacíos. En caso de error se muestra feedback visual al usuario.

Ejemplos:

- Registro: todos los campos son obligatorios.
- Login: el documento debe existir en los usuarios registrados.
- Gasto: valor, descripción, fecha y categoría son obligatorios.
- Gasto: el valor debe ser mayor que cero.

## Sugerencia para commits

Cada integrante debe realizar commits significativos relacionados con:

- Implementación de rutas.
- Creación de contexto de autenticación.
- Formularios con `useState`.
- Componentes con Props.
- Servicios para mocks.
- Validaciones.
- Estilos.
- Actualización del README.
