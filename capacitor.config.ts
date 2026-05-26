import { CapacitorConfig } from '@capacitor/cli';

/**
 * Configuración principal de Capacitor para la app I Want It, I Got It.
 * Define el appId, nombre de la app y configuraciones de servidor.
 */
const config: CapacitorConfig = {
  appId: 'com.iwantitgotit.app',
  appName: 'I Want It, I Got It',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    // Configuración del plugin de Preferencias (almacenamiento local)
    Preferences: {
      group: 'iwantitgotit'
    }
  }
};

export default config;
