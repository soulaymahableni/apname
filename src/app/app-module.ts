import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Premier } from './premier/premier';
import { Appareil } from './appareil/appareil';
import { AppareilDashboard } from './appareil-dashboard/appareil-dashboard';
import { AppareilDetail } from './appareil-detail/appareil-detail';
import { Welcome } from './welcome/welcome';
import { Contact } from './contact/contact';
import { Authentif } from './authentif/authentif';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    App,
    Premier,
    Appareil,
    AppareilDashboard,
    AppareilDetail,
    Welcome,
    Contact,
    Authentif
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
