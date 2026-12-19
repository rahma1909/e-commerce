import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import {
  HttpClient,
  provideHttpClient,
  withFetch,
  withInterceptors,
} from '@angular/common/http';
<<<<<<< HEAD

=======
import { provideAnimations } from '@angular/platform-browser/animations';
>>>>>>> e3f836a5224278725f9ef46e67fe1431ec3f832f
import { provideToastr } from 'ngx-toastr';
import { headersInterceptor } from './core/interceptors/headers.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { NgxSpinnerModule } from 'ngx-spinner';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';



export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}


export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(
      withFetch(),
      withInterceptors([headersInterceptor, errorInterceptor])
    ),
<<<<<<< HEAD

=======
    provideAnimations(),
>>>>>>> e3f836a5224278725f9ef46e67fe1431ec3f832f
    provideClientHydration(),
    provideAnimationsAsync(),
    provideToastr(),
    importProvidersFrom(NgxSpinnerModule,
      TranslateModule.forRoot({
        defaultLanguage:'en',
        loader:{
          provide:TranslateLoader,
          useFactory:(HttpLoaderFactory),
          deps:[HttpClient]
        }
      })
    ),
  ],
};
