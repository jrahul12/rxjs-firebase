import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { StudentService } from '../../service/student.service';
import { IStudent } from '../../model/std';
import { SnackBarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-std-dashboard',
  templateUrl: './std-dashboard.component.html',
  styleUrls: ['./std-dashboard.component.scss']
})
export class StdDashboardComponent implements OnInit {

  constructor(private _stdService: StudentService,
    private _snackBar:SnackBarService
  ) { }

  stdArr: IStudent[] = []

  ngOnInit(): void {
    this.fetchAll()
  }

  fetchAll() {
    this._stdService.fetchAll().subscribe(res => {
      this.stdArr = res
    })
  }


  onAdd(std: IStudent) {
    this.stdArr.unshift(std);
    this._snackBar.snackBar(`Student Added SuccessFully With Name ${std.name}`)
  }

  onRemove(id: string) {
    this._stdService.onRemove(id).subscribe(() => {
      const index = this.stdArr.findIndex(s => s.id === id);
      if (index !== -1) {
        this.stdArr.splice(index, 1);
        this._snackBar.snackBar(`Student Removed With Id ${id}`)
      }
    });
  }

  onUpdate(std: IStudent) {
    const index = this.stdArr.findIndex(s => s.id === std.id);

    this.stdArr[index] = std;
    this._snackBar.snackBar(`Student Updated SuccessFully With Name ${std.name}`)
  }


}
