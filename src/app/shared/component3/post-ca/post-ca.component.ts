import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../../model/std';
import { PostService } from '../../service/post.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ConfirmationComponent } from '../../component/confirmation/confirmation.component';

@Component({
  selector: 'app-post-ca',
  templateUrl: './post-ca.component.html',
  styleUrls: ['./post-ca.component.scss']
})
export class PostCaComponent implements OnInit {

  @Input() postObj!: Ipost

  constructor(private _service: PostService,
    private _matDailog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  onRemove(post: Ipost) {
    let matConfig = new MatDialogConfig()
    matConfig.data = `${post.title}`
    matConfig.width = '400px',
      matConfig.disableClose = true
    let dailog = this._matDailog.open(ConfirmationComponent, matConfig)
    dailog.afterClosed().subscribe((input: boolean) => {
      if (input) {
        this._service.onRemove(post.id).subscribe({
          next: data => {
            this._service.removeSub(post.id)
          }
        })
      }
    })
  }

  onEdit(postObj: Ipost) {
    this._service.editSub(postObj)
  }

}
