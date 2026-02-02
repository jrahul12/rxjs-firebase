import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostCaComponent } from './post-ca.component';

describe('PostCaComponent', () => {
  let component: PostCaComponent;
  let fixture: ComponentFixture<PostCaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostCaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostCaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
