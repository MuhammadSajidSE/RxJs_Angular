import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinalPromiceComponent } from './final-promice.component';

describe('FinalPromiceComponent', () => {
  let component: FinalPromiceComponent;
  let fixture: ComponentFixture<FinalPromiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinalPromiceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FinalPromiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
