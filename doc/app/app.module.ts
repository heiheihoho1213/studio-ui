import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule, Inject } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { GalleryModule } from './gallery/gallery.module';
import { SuiModule } from 'studio-ui';

import { StyleManagerService } from './shared';

@NgModule({
  imports: [
    RouterModule.forRoot([
      {
        path: '',
        redirectTo: '/gallery',
        pathMatch: 'full',
      },
    ], {useHash: true}),
  ],
  exports: [
    RouterModule,
  ],
})
export class AppRoutingModule { }

@NgModule({
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    SuiModule,
    GalleryModule,
    AppRoutingModule,
  ],
  declarations: [
    AppComponent,
  ],
  providers: [
    StyleManagerService,
  ],
  bootstrap: [AppComponent],
})
export class AppModule { }
