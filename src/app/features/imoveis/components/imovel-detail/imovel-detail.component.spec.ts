import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImovelDetailComponent } from './imovel-detail.component';

describe('ImovelDetail', () => {
  let component: ImovelDetailComponent;
  let fixture: ComponentFixture<ImovelDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ImovelDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImovelDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
