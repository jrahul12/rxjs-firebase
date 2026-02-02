import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Ipost } from '../model/std';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  BASE_URL: string = environment.TODOS_URL

  POST_URL: string = `${this.BASE_URL}/posts`

  constructor(private _http: HttpClient) { }

  private addSub$: Subject<Ipost> = new Subject<Ipost>()

  addObs: Observable<Ipost> = this.addSub$.asObservable()

  addSub(post: Ipost) {
    this.addSub$.next(post)
  }

  private removeSub$: Subject<number> = new Subject<number>()

  removeObs: Observable<number> = this.removeSub$.asObservable()

  removeSub(id: number) {
    this.removeSub$.next(id)
  }

  private editSub$: Subject<Ipost> = new Subject<Ipost>()

  editObs: Observable<Ipost> = this.editSub$.asObservable()

  editSub(post: Ipost) {
    this.editSub$.next(post)
  }

  private updateSub$: Subject<Ipost> = new Subject<Ipost>()

  updateObs: Observable<Ipost> = this.updateSub$.asObservable()

  updateSub(post: Ipost) {
    this.updateSub$.next(post)
  }

  fetchAll(): Observable<Ipost[]> {
    return this._http.get<Ipost[]>(this.POST_URL)
  }

  onAdd(post: Ipost): Observable<Ipost> {
    return this._http.post<Ipost>(this.POST_URL, post)
  }

  onRemove(id: number): Observable<number> {
    let URL = `${this.BASE_URL}/posts/${id}`
    return this._http.delete<number>(URL)
  }

  onUpdate(post: Ipost): Observable<Ipost> {
    return this._http.patch<Ipost>(`${this.POST_URL}/${post.id}`, post)
  }
}
