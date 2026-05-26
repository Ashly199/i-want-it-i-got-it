import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

// Punto de entrada principal de la aplicación Angular/Ionic
platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.log(err));
