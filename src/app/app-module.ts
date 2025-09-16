import { Component, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppRoutingModule } from './app-routing-module';

import { AdminComponent } from './components/admin/admin';
import { AuthComponent } from './components/auth/auth';
import { EmployeeComponent } from './components/employee/employee';

@NgModule({
  declarations: [
    AdminComponent,
    AuthComponent,
    EmployeeComponent,

  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [Component]
})
export class AppModule { }
