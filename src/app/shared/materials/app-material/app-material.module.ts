import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from "@angular/material/button";
import { MatDialogModule } from "@angular/material/dialog";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { MatIconModule } from "@angular/material/icon";


const Arr = [
  CommonModule,
  MatButtonModule,
  MatDialogModule,
  MatSnackBarModule,
  MatIconModule
]

@NgModule({
  declarations: [],

  imports: [
    [...Arr]
  ],
  exports: [
    [...Arr]
  ]
})
export class AppMaterialModule {

}
