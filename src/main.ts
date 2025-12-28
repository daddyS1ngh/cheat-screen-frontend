import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { provideHttpClient } from '@angular/common/http';
import { addIcons } from 'ionicons';
import {
  desktopOutline,
  optionsOutline,
  tvOutline,
  cameraOutline,
  flaskOutline,
  checkmarkOutline,
  syncOutline,
  helpCircleOutline,
  documentTextOutline,
  settingsOutline,
  playOutline,
  speedometer,
  speedometerOutline
} from 'ionicons/icons';


bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideHttpClient(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
});

addIcons({
  'desktop-outline': desktopOutline,
  'options-outline': optionsOutline,
  'tv-outline': tvOutline,
  'camera-outline': cameraOutline,
  'flask-outline': flaskOutline,
  'checkmark-outline': checkmarkOutline,
  'sync-outline': syncOutline,
  'help-circle-outline': helpCircleOutline,
  'document-text-outline': documentTextOutline,
  'settings-outline': settingsOutline,
  'play-outline': playOutline,
  'speedometer-outline': speedometerOutline
});