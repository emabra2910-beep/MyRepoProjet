import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadherentComponent } from './listadherent.component';

describe('ListadherentComponent', () => {
  let component: ListadherentComponent;
  let fixture: ComponentFixture<ListadherentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListadherentComponent]
    });
    fixture = TestBed.createComponent(ListadherentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
