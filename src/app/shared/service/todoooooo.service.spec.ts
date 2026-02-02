import { TestBed } from '@angular/core/testing';

import { TodooooooService } from './todoooooo.service';

describe('TodooooooService', () => {
  let service: TodooooooService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TodooooooService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
