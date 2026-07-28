# Mi Perfil

App hecha con [Expo](https://docs.expo.dev/) y React Native que muestra una tarjeta de perfil: avatar, nombre, rol y una lista de habilidades.

## Requisitos

- [Node.js](https://nodejs.org/) instalado (v18 o superior).
- La app **Expo Go** instalada en tu teléfono ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779)).
- El teléfono y la computadora conectados a la **misma red Wi-Fi**.

## Instalación

Clona o descarga el proyecto y, dentro de la carpeta, instala las dependencias:

```bash
npm install
```

## Correr el proyecto

Inicia el servidor de desarrollo de Expo:

```bash
npx expo start
```

Esto abre una ventana en la terminal con un código QR:

- **Android**: abre la app Expo Go y escanea el QR desde su lector integrado.
- **iOS**: abre la app de la Cámara y escanea el QR; te dará la opción de abrirlo en Expo Go.

La app se compilará y cargará automáticamente en tu teléfono. Cada vez que guardes un cambio en el código, se recargará sola (Fast Refresh).

## Otros comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm run start` | Igual que `npx expo start`, inicia el servidor de desarrollo. |
| `npm run android` | Abre la app en un emulador de Android (requiere Android Studio configurado). |
| `npm run ios` | Abre la app en el simulador de iOS (requiere macOS + Xcode). |
| `npm run web` | Corre la app en el navegador web. |

## Estructura del proyecto

```
mi-perfil/
├── App.js        # Componente principal: la tarjeta de perfil
├── index.js       # Punto de entrada, registra App.js
├── app.json        # Configuración de Expo (nombre, ícono, splash screen, etc.)
├── assets/         # Íconos e imágenes de la app
└── package.json      # Dependencias y scripts del proyecto
```

## Notas

- El avatar se carga desde una URL de internet, por lo que se necesita conexión a internet para verlo.
- Puedes editar los datos del perfil (nombre, rol, foto y habilidades) modificando el objeto `PROFILE` al inicio de `App.js`.
