import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment';
import { IStudent } from '../model/std';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  BASE_URL: string = environment.BASE_URL
  POST_URL: string = `${this.BASE_URL}/student.json`
  stdArr: any;

  constructor(private _http: HttpClient) { }

  fetchAll(): Observable<IStudent[]> {
    return this._http.get(this.POST_URL).pipe(
      map((obj: any) => {
        let stdArr: IStudent[] = [];

        for (const key in obj) {
          stdArr.push({
            ...obj[key],
            id: key
          });
        }
        return stdArr;
      })
    );
  }

  onEdit$: Subject<IStudent> = new Subject<IStudent>()

  editObs: Observable<IStudent> = this.onEdit$.asObservable()

  editSub(std: IStudent) {
    this.onEdit$.next(std)
  }

  updateSub$: Subject<IStudent> = new Subject<IStudent>()

  updateObs: Observable<IStudent> = this.updateSub$.asObservable()

  updateSub(std: IStudent) {
    this.updateSub$.next(std)
  }

  onAdd(std: IStudent) {
    return this._http.post<{ name: string }>(this.POST_URL, std);
  }


  onRemove(id: string) {
    const url = `${this.BASE_URL}/student/${id}.json`;
    return this._http.delete(url);
  }

  onUpdate(std: IStudent) {
    return this._http.patch<IStudent>(
      `${this.BASE_URL}/student/${std.id}.json`,  
      std
    );
  }



}                                     
