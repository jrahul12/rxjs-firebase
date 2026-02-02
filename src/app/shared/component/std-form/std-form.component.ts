import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FormControl, FormGroup, NgForm, Validators } from '@angular/forms';
import { IStudent } from '../../model/std';
import { StudentService } from '../../service/student.service';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit {

  stdForm!: FormGroup;
  isInEditMode: boolean = false
  editId!: string

  @Output() stdEmit = new EventEmitter<IStudent>();
  @Output() onUpdateEmit = new EventEmitter<IStudent>();

  constructor(private _service: StudentService) { }

  ngOnInit(): void {
    this.createForm()
    this._service.editObs.subscribe({
      next: data => {
        this.stdForm.patchValue(data)
        this.isInEditMode = true
        this.editId = data.id
      }
    })
  }

  createForm() {
    this.stdForm = new FormGroup({
      name: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required]),
      city: new FormControl(null, [Validators.required]),
      class: new FormControl(null, [Validators.required])
    })
  }

  onAdd() {
    if (this.stdForm.valid) {
      const createObj = this.stdForm.value;
      this._service.onAdd(createObj).subscribe({
        next: res => {
          const newStudent: IStudent = {
            ...createObj,
            id: res.name
          };
          this.stdEmit.emit(newStudent);
          this.stdForm.reset();
        },
        error: err => console.error('Add failed', err)
      });
    }
  }
  onUpdate() {
    if (this.stdForm.invalid) return;

    const updatedStd: IStudent = {
      ...this.stdForm.value,
      id: this.editId
    };

    this._service.onUpdate(updatedStd).subscribe({
      next: res => {
        this.onUpdateEmit.emit(res);
        this.stdForm.reset();
        this.isInEditMode = false;
      }
    });
  }


}
