# Aplicación React Native con Expo - Evaluación 2

Esta aplicación móvil fue desarrollada con React Native y Expo, implementando TypeScript, gestión de estado y navegación con Expo Router. Esta versión fue desarrollada como parte 
de la Evaluación 2 de Desarrollo App Moviles

## 🚀 Características

- Desarrollada con **React Native** y **Expo**
- Configurada completamente en **TypeScript**
- Navegación implementada con **Expo Router**
- Sistema de autenticación con validación
- Gestión de estado usando React Hooks
- Interfaz de usuario intuitiva

## 📱 Funcionalidades

- **Pantalla de Login**
  - Campo para Email
  - Campo para Password (modo seguro)
  - Validación de contraseña
  - Mensaje de error si la contraseña es incorrecta

- **Navegación por Tabs**
  - Tab Home: Pantalla principal con mensaje de bienvenida
  - Tab Perfil: Muestra el email ingresado en el login
  - Tab Todos/New: Pestaña para crear tareas
  - Tab Todos/Index: Pestaña para ver el listado de tareas creadas (solo visibles para el usuario que las creó)

## 🛠️ Tecnologías Utilizadas

- React Native
- Expo
- TypeScript
- Expo Router
- React Hooks (useState, useContext)
- Copilot (Debug, Documentació´n)

## 🎥 Demo en Video

[Ver demostración de la aplicación](https://youtube.com/shorts/qSxgVxteBVE): 

## ✅ Funcionalidad añadida: TODO List

Se implementó un sistema de tareas asociado a usuarios autenticados. Resumen:

- Crear tareas con: título, foto (cámara o galería) y la ubicación desde donde se creó la tarea.
- Eliminar tareas.
- Marcar tareas como completadas/no completadas.
- Cada tarea está asociada al usuario que inició sesión y sólo es visible por ese usuario.
- Las tareas se persisten localmente usando `AsyncStorage`. Las fotos se guardan en el sistema de archivos local mediante `expo-file-system`.

Rutas principales (file-based routing con Expo Router):

- `/(tabs)/todos` — Lista de tareas del usuario.
- `/(tabs)/todos/new` — Formulario para crear una tarea.


## 🧑‍💻 Desarrollo

Este proyecto fue desarrollado como parte de la Evaluación 2 del curso de Desarrollo de Aplicaciones Móviles en IPSS.

## ⚙️ Instrucciones de Uso

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
