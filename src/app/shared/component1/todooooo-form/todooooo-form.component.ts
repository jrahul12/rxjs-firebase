import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Itodoooooo } from '../../model/std';
import { TodooooooService } from '../../service/todoooooo.service';

@Component({
  selector: 'app-todooooo-form',
  templateUrl: './todooooo-form.component.html',
  styleUrls: ['./todooooo-form.component.scss']
})
export class TodoooooFormComponent implements OnInit {

  todoForm!: FormGroup
  constructor(private _todoService: TodooooooService) { }
  editId!: number
  isInEditMode: boolean = false
  ngOnInit(): void {
    this.createForm()

    this._todoService.editObs$.subscribe(data => {
      this.todoForm.patchValue(data)
      this.isInEditMode = true
      this.editId = data.id
    })
  }

  createForm() {
    this.todoForm = new FormGroup({
      title: new FormControl(null, [Validators.required])
    })
  }

  onAdd() {
    if (this.todoForm.valid) {
      let creteObj: Itodoooooo = {
        ...this.todoForm.value,
        id: Date.now()
      }
      this._todoService.onAdd(creteObj).subscribe({
        next: data => {
          this._todoService.createSub(data)
          this.todoForm.reset()
        }
      })
    }
  }

  onUpdate() {
    if (this.todoForm.valid) {
      let update_obj: Itodoooooo = this.todoForm.value;
      update_obj.id = this.editId
      this._todoService.onUpdate(update_obj)
        .subscribe({
          next: res => {
            this._todoService.updateSub(res)
            this.isInEditMode=false
            this.todoForm.reset()
          },
          error: err => {

          }
        })
    }
  }
}
