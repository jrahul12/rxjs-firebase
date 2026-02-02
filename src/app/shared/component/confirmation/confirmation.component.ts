import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.scss']
})
export class ConfirmationComponent implements OnInit {

  msg!: string

  constructor(private dailogRef: MatDialogRef<ConfirmationComponent>,
    @Inject(MAT_DIALOG_DATA) data: string
  ) {
    this.msg = data
  }

  ngOnInit(): void {
  }

  onClick(flag: boolean) {
    this.dailogRef.close(flag)
  }

}
