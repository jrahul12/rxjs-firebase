import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { Itodoooooo } from '../model/std';

@Injectable({
  providedIn: 'root'
})
export class TodooooooService {

  todos = [
    { id: 1, title: "Learn JavaScript", completed: true },
    { id: 2, title: "Learn TypeScript", completed: false },
    { id: 3, title: "Build Todo App", completed: false }
  ];

  private addSub$: Subject<Itodoooooo> = new Subject<Itodoooooo>()

  addObs$: Observable<Itodoooooo> = this.addSub$.asObservable()

  private removeSub$: Subject<number> = new Subject<number>()

  removeObs$: Observable<number> = this.removeSub$.asObservable()

  private updateSub$: Subject<Itodoooooo> = new Subject<Itodoooooo>()

  updateObs$: Observable<Itodoooooo> = this.updateSub$.asObservable()

  private editSub$: Subject<Itodoooooo> = new Subject<Itodoooooo>()

  editObs$: Observable<Itodoooooo> = this.editSub$.asObservable()

  editSub(todo: Itodoooooo) {
    return this.editSub$.next(todo)
  }
  createSub(todo: Itodoooooo) {
    return this.addSub$.next(todo)
  }

  updateSub(todo: Itodoooooo) {
    return this.updateSub$.next(todo)
  }

  removeSub(id: number) {
    return this.removeSub$.next(id)
  }

  constructor() { }

  fetchAll() {
    return of(this.todos)
  }
  onAdd(todo: Itodoooooo) {
    return of(todo)
  }
  onRemove(id: number) {
    return of(id)
  }
  onUpdate(todo: Itodoooooo) {
    return of(todo)
  }
}
