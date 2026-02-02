import { Component, OnInit } from '@angular/core';
import { PostService } from '../../service/post.service';
import { Ipost } from '../../model/std';
import { SnackBarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-post-da',
  templateUrl: './post-da.component.html',
  styleUrls: ['./post-da.component.scss']
})
export class PostDaComponent implements OnInit {

  postArr: Ipost[] = []

  constructor(private _service: PostService,
    private _snackBar: SnackBarService
  ) { }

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
      this._snackBar.snackBar(`Post Added SuccessFully With Name ${res.title}`)
    })
  }

  onRemove() {
    this._service.removeObs.subscribe(res => {
      let value = this.postArr.findIndex(p => p.id === res)
      if (value > -1) {
        this.postArr.splice(value, 1)
        this._snackBar.snackBar(`Post Removed SuccessFully ${res}`)
      }
    })
  }

  onUpdate() {
    this._service.updateObs.subscribe(data => {
      let getIndex = this.postArr.findIndex(p => p.id === data.id)
      this.postArr[getIndex] = data
      this._snackBar.snackBar(`Post Updated SuccessFully with Name ${data.title}`)
    })
  }
}
