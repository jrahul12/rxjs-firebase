import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoooooFormComponent } from './todooooo-form.component';

describe('TodoooooFormComponent', () => {
  let component: TodoooooFormComponent;
  let fixture: ComponentFixture<TodoooooFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoooooFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoooooFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
