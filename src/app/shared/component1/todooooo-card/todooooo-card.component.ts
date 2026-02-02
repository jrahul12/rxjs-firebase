import { Component, Input, OnInit } from '@angular/core';
import { Itodoooooo } from '../../model/std';
import { TodooooooService } from '../../service/todoooooo.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ConfirmationComponent } from '../../component/confirmation/confirmation.component';

@Component({
  selector: 'app-todooooo-card',
  templateUrl: './todooooo-card.component.html',
  styleUrls: ['./todooooo-card.component.scss']
})
export class TodoooooCardComponent implements OnInit {

  @Input() todoArr!: Itodoooooo[]

  constructor(private _remove: TodooooooService,
    private _matDailog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  onRemove(todo: Itodoooooo) {
    let matConfig = new MatDialogConfig()
    matConfig.data = `${todo.title}`
    matConfig.width = '400px',
      matConfig.disableClose = true
    let dailog = this._matDailog.open(ConfirmationComponent, matConfig)
    dailog.afterClosed().subscribe((input: boolean) => {
      if (input) {
        this._remove.onRemove(todo.id).subscribe({
          next: data => {
            this._remove.removeSub(data)
          }
        })
      }
    })
  }
  onEdit(todo: Itodoooooo) {
    this._remove.editSub(todo)
  }
}
