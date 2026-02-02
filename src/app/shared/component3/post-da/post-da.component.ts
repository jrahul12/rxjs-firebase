import { Component, OnInit } from '@angular/core';
import { PostService } from '../../service/post.service';
import { Ipost } from '../../model/std';

@Component({
  selector: 'app-post-da',
  templateUrl: './post-da.component.html',
  styleUrls: ['./post-da.component.scss']
})
export class PostDaComponent implements OnInit {

  postArr: Ipost[] = []

  constructor(private _service: PostService) { }

  ngOnInit(): void {
    this.fetchAll()
    this.onAdd()
    this.onRemove()
    this.onUpdate()
  }

  fetchAll() {
    this._service.fetchAll().subscribe(res => {
      this.postArr = res
    })
  }

  onAdd() {
    this._service.addObs.subscribe(res => {
      this.postArr.unshift(res)
    })
  }

  onRemove() {
    this._service.removeObs.subscribe(res => {
      let value = this.postArr.findIndex(p => p.id === res)
      if (value > -1) {
        this.postArr.splice(value, 1)
      }
    })
  }

  onUpdate() {
    this._service.updateObs.subscribe(data => {
      let getIndex = this.postArr.findIndex(p => p.id === data.id)
      this.postArr[getIndex] = data
    })
  }
}
