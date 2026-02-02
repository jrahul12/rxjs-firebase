import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StdDashboardComponent } from './shared/component/std-dashboard/std-dashboard.component';
import { StdFormComponent } from './shared/component/std-form/std-form.component';
import { StdCardComponent } from './shared/component/std-card/std-card.component';
import { HttpClientModule } from "@angular/common/http";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ConfirmationComponent } from './shared/component/confirmation/confirmation.component';
import { AppMaterialModule } from './shared/materials/app-material/app-material.module';
import { TodoooooDashboardComponent } from './shared/component1/todooooo-dashboard/todooooo-dashboard.component';
import { TodoooooFormComponent } from './shared/component1/todooooo-form/todooooo-form.component';
import { TodoooooCardComponent } from './shared/component1/todooooo-card/todooooo-card.component';
import { PostDaComponent } from './shared/component3/post-da/post-da.component';
import { PostFoComponent } from './shared/component3/post-fo/post-fo.component';
import { PostCaComponent } from './shared/component3/post-ca/post-ca.component';
import { MatSnackBarModule } from "@angular/material/snack-bar";

@NgModule({
  declarations: [
    AppComponent,
    StdDashboardComponent,
    StdFormComponent,
    StdCardComponent,
    ConfirmationComponent,
    TodoooooDashboardComponent,
    TodoooooFormComponent,
    TodoooooCardComponent,
    PostDaComponent,
    PostFoComponent,
    PostCaComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppMaterialModule,
    ReactiveFormsModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
