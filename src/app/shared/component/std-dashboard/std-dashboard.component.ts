import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { StudentService } from '../../service/student.service';
import { IStudent } from '../../model/std';

@Component({
  selector: 'app-std-dashboard',
  templateUrl: './std-dashboard.component.html',
  styleUrls: ['./std-dashboard.component.scss']
})
export class StdDashboardComponent implements OnInit {

  constructor(private _stdService: StudentService) { }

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
  }

  onRemove(id: string) {
    this._stdService.onRemove(id).subscribe(() => {
      const index = this.stdArr.findIndex(s => s.id === id);
      if (index !== -1) {
        this.stdArr.splice(index, 1);
      }
    });
  }

  onUpdate(std: IStudent) {
    const index = this.stdArr.findIndex(s => s.id === std.id);

    this.stdArr[index] = std;
  }


}
