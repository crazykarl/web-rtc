import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideFirebaseApp(() => initializeApp({ projectId: "web-direct-d1d4d", appId: "1:167113854121:web:e120a4f41c281f6cb3edb8", storageBucket: "web-direct-d1d4d.firebasestorage.app", apiKey: "AIzaSyD-VQ6n5D5f5DGmELw7qNDu37R4EaNMdIg", authDomain: "web-direct-d1d4d.firebaseapp.com", messagingSenderId: "167113854121" })), provideFirestore(() => getFirestore())
  ]
};
