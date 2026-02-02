import { Component, OnInit } from '@angular/core';
import { TodooooooService } from '../../service/todoooooo.service';
import { Itodoooooo } from '../../model/std';
import { SnackBarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-todooooo-dashboard',
  templateUrl: './todooooo-dashboard.component.html',
  styleUrls: ['./todooooo-dashboard.component.scss']
})
export class TodoooooDashboardComponent implements OnInit {

  todosArr: Itodoooooo[] = []

  constructor(private _todos: TodooooooService,
    private _snackBar: SnackBarService
  ) { }

  ngOnInit(): void {
    this.fetchData()
    this.onAdd()
    this.onRemove()
    this.onUpdate()
  }
  fetchData() {
    this._todos.fetchAll().subscribe(res => {
      this.todosArr = res
    })
  }
  onAdd() {
    this._todos.addObs$.subscribe(res => {
      this.todosArr.unshift(res)
      this._snackBar.snackBar(`Todo Added With Name ${res.title}`)
    })
  }
  onRemove() {
    this._todos.removeObs$.subscribe(res => {
      let value = this.todosArr.findIndex(t => t.id === res)
      if (value > -1) {
        this.todosArr.splice(value, 1)
        this._snackBar.snackBar(`Todo Removed With Id ${res}`)
      }
    })
  }

  onUpdate() {
    this._todos.updateObs$.subscribe(res => {
      let ind = this.todosArr.findIndex(t => t.id === res.id);
      this.todosArr[ind] = res
      this._snackBar.snackBar(`Todo Updated SuccessFully with Name ${res.title}`)
    })
  }

}
