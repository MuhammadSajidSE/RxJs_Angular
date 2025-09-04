import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectReplaceComponent } from './subject-replace.component';

describe('SubjectReplaceComponent', () => {
  let component: SubjectReplaceComponent;
  let fixture: ComponentFixture<SubjectReplaceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectReplaceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectReplaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
