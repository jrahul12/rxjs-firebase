import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostFoComponent } from './post-fo.component';

describe('PostFoComponent', () => {
  let component: PostFoComponent;
  let fixture: ComponentFixture<PostFoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostFoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostFoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
