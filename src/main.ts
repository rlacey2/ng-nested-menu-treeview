import { bootstrapApplication } from '@angular/platform-browser';
//import { provideForms } from '@angular/forms';
import { provideAnimations } from '@angular/platform-browser/animations';
import { AppComponent } from './app/app';

bootstrapApplication(AppComponent, {
  providers: [  provideAnimations()]
});
