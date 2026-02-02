import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Ipost } from '../../model/std';
import { PostService } from '../../service/post.service';

@Component({
  selector: 'app-post-fo',
  templateUrl: './post-fo.component.html',
  styleUrls: ['./post-fo.component.scss']
})
export class PostFoComponent implements OnInit {

  isInEditMode: boolean = false
  editObj!: number
  postForm!: FormGroup

  constructor(private _service: PostService) { }

  ngOnInit(): void {
    this.createForm()
    this.editFunc()
  }

  createForm() {
    this.postForm = new FormGroup({
      title: new FormControl(null, [Validators.required]),
      body: new FormControl(null, [Validators.required])
    })
  }

  editFunc() {
    this._service.editObs.subscribe({
      next: data => {
        this.postForm.patchValue(data)
        this.isInEditMode = true
        this.editObj = data.id
      }
    })
  }

  onAdd() {
    if (this.postForm.valid) {
      let createObj: Ipost = {
        ...this.postForm.value,
        id: Date.now()
      }
      this._service.onAdd(createObj).subscribe({
        next: data => {
          this._service.addSub(data)
          this.postForm.reset()
        }
      })
    }
  }

  onUpdate() {
    if (this.postForm.valid) {
      let createObj: Ipost = {
        ...this.postForm.value,
        id: this.editObj
      }
      this._service.onUpdate(createObj).subscribe({
        next: data => {
          this._service.updateSub(data)
          this.postForm.reset()
          this.isInEditMode = false
        }
      })
    }
  }

}
