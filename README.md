# 💄 I Want It, I Got It

Aplicación móvil híbrida de tienda de maquillaje desarrollada con **Ionic + Angular + Capacitor**.

**Autora:** Ashly Corazón Mosquera Alegría  
**Institución:** Fundación Universitaria Compensar  
**Materia:** Desarrollo de Aplicaciones Móviles Nativas

---

## 🚀 Tecnologías

| Tecnología | Versión | Uso |
|---|---|---|
| Ionic Framework | 7.x | UI y componentes móviles |
| Angular | 17.x | Framework frontend |
| Capacitor | 5.x | Runtime nativo Android/iOS |
| Firebase Auth | 10.x | Autenticación de usuarios |
| Firebase Firestore | 10.x | Base de datos / API |
| Capacitor Preferences | 5.x | Almacenamiento local |

## ✅ Funcionalidades

- 🔐 **Autenticación** — Login y registro con Firebase Authentication
- 🛍️ **Catálogo** — Productos de maquillaje con filtro por categoría
- 🛒 **Carrito de compras** — Agregar, modificar y eliminar productos
- 💾 **Almacenamiento local** — Sesión y carrito persistidos con Capacitor Preferences
- 👤 **Perfil de usuario** — Datos del usuario autenticado

---

## ⚙️ Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/TU_USUARIO/i-want-it-i-got-it.git
cd i-want-it-i-got-it
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar Firebase
Edita `src/environments/environment.ts` con los datos de tu proyecto Firebase:
```typescript
export const environment = {
  production: false,
  firebaseConfig: {
    apiKey: "TU_API_KEY",
    authDomain: "TU_PROJECT.firebaseapp.com",
    projectId: "TU_PROJECT_ID",
    // ...
  }
};
```

### 4. Ejecutar en navegador
```bash
ionic serve
```

### 5. Compilar para Android
```bash
ionic build
npx cap add android
npx cap sync android
npx cap open android
```

### 6. Compilar para iOS (requiere Mac + Xcode)
```bash
ionic build
npx cap add ios
npx cap sync ios
npx cap open ios
```

---

## 📁 Estructura del Proyecto

```
src/app/
├── auth/           # Login y Registro
├── home/           # Catálogo principal
├── products/       # Detalle de producto
├── cart/           # Carrito de compras
├── profile/        # Perfil de usuario
├── services/       # AuthService, ProductosService, CarritoService
├── models/         # Interfaces TypeScript
└── guards/         # AuthGuard
```
