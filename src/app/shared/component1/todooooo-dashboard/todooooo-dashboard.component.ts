import { Component, OnInit } from '@angular/core';
import { TodooooooService } from '../../service/todoooooo.service';
import { Itodoooooo } from '../../model/std';

@Component({
  selector: 'app-todooooo-dashboard',
  templateUrl: './todooooo-dashboard.component.html',
  styleUrls: ['./todooooo-dashboard.component.scss']
})
export class TodoooooDashboardComponent implements OnInit {

  todosArr: Itodoooooo[] = []

  constructor(private _todos: TodooooooService) { }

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
    })
  }
  onRemove() {
    this._todos.removeObs$.subscribe(res => {
      let value = this.todosArr.findIndex(t => t.id === res)
      if (value > -1) {
        this.todosArr.splice(value, 1)
      }
    })
  }

  onUpdate() {
    this._todos.updateObs$.subscribe(res => {
      let ind = this.todosArr.findIndex(t => t.id === res.id);
      this.todosArr[ind] = res
    })
  }

}
