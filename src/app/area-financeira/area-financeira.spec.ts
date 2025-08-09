import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AreaFinanceira } from './area-financeira';

describe('AreaFinanceira', () => {
  let component: AreaFinanceira;
  let fixture: ComponentFixture<AreaFinanceira>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AreaFinanceira]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AreaFinanceira);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
