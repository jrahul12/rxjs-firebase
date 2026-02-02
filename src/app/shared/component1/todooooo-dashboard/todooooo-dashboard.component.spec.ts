import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoooooDashboardComponent } from './todooooo-dashboard.component';

describe('TodoooooDashboardComponent', () => {
  let component: TodoooooDashboardComponent;
  let fixture: ComponentFixture<TodoooooDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoooooDashboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoooooDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
