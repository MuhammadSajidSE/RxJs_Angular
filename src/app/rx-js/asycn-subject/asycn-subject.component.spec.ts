import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsycnSubjectComponent } from './asycn-subject.component';

describe('AsycnSubjectComponent', () => {
  let component: AsycnSubjectComponent;
  let fixture: ComponentFixture<AsycnSubjectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsycnSubjectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsycnSubjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
