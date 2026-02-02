import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IStudent } from '../../model/std';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ConfirmationComponent } from '../confirmation/confirmation.component';
import { StudentService } from '../../service/student.service';

@Component({
  selector: 'app-std-card',
  templateUrl: './std-card.component.html',
  styleUrls: ['./std-card.component.scss']
})
export class StdCardComponent implements OnInit {

  @Output() removeStd = new EventEmitter<string>();

  @Input() stdArr!: IStudent[]

  constructor(private _matDailog: MatDialog,
    private _service: StudentService
  ) { }

  ngOnInit(): void {
  }

  onRemove(std: IStudent) {
    let matConfig = new MatDialogConfig()
    matConfig.data = `${std.name}`
    matConfig.width = '400px',
      matConfig.disableClose = true
    let dailog = this._matDailog.open(ConfirmationComponent, matConfig)
    dailog.afterClosed().subscribe((input: boolean) => {
      if (input) {
        this.removeStd.emit(std.id)
      }
    })
  }

  onEdit(std: IStudent) {
    this._service.onEdit$.next(std)
  }

}
