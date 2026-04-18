# Impostor App

Una aplicación React Native construida con Expo que soporta tanto plataformas móviles como web.

## Características

- ✅ Soporte multiplataforma (iOS, Android, Web)
- ✅ TypeScript para seguridad de tipos
- ✅ Expo Router para navegación
- ✅ Hot reloading para desarrollo rápido
- ✅ Optimizado para web y móvil

## Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm start
```

> **Nota**: Este proyecto usa Expo SDK 54. Asegúrate de tener la versión compatible de Expo Go instalada en tu dispositivo.

## Scripts Disponibles

- `npm start` - Inicia el servidor de desarrollo de Expo
- `npm run web` - Inicia el servidor web
- `npm run ios` - Inicia el simulador de iOS
- `npm run android` - Inicia el emulador de Android

## Desarrollo

### Para desarrollo móvil:
1. Instala la app Expo Go en tu dispositivo móvil
2. Ejecuta `npm start` y escanea el código QR

### Para desarrollo web:
1. Ejecuta `npm run web`
2. La aplicación se abrirá en http://localhost:8081

## Estructura del Proyecto

```
├── app/                 # Rutas de la aplicación (Expo Router)
│   ├── _layout.tsx     # Layout principal
│   └── index.tsx       # Pantalla de inicio
├── assets/             # Recursos (imágenes, iconos)
├── components/         # Componentes reutilizables
├── .github/           # Configuración de GitHub
├── app.json           # Configuración de Expo
└── package.json       # Dependencias del proyecto
```

## Tecnologías Utilizadas

- React Native
- Expo SDK
- TypeScript
- Expo Router
- React Native Web

## Próximos Pasos

1. Personaliza la pantalla de inicio en `app/index.tsx`
2. Agrega nuevas pantallas creando archivos en el directorio `app/`
3. Crea componentes reutilizables en el directorio `components/`
4. Personaliza los estilos y colores según tu diseño