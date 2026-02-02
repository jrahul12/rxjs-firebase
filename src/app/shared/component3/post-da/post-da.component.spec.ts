import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostDaComponent } from './post-da.component';

describe('PostDaComponent', () => {
  let component: PostDaComponent;
  let fixture: ComponentFixture<PostDaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostDaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostDaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
