import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoooooCardComponent } from './todooooo-card.component';

describe('TodoooooCardComponent', () => {
  let component: TodoooooCardComponent;
  let fixture: ComponentFixture<TodoooooCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoooooCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoooooCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
