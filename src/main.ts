import { bootstrapApplication } from '@angular/platform-browser';
import { AppNotes } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(AppNotes, appConfig).catch((err) => console.error(err));
