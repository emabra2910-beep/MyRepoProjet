import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeannoncesComponent } from './listeannonces.component';

describe('ListeannoncesComponent', () => {
  let component: ListeannoncesComponent;
  let fixture: ComponentFixture<ListeannoncesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListeannoncesComponent]
    });
    fixture = TestBed.createComponent(ListeannoncesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
