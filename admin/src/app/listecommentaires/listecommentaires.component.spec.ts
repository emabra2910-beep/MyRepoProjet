import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListecommentairesComponent } from './listecommentaires.component';

describe('ListecommentairesComponent', () => {
  let component: ListecommentairesComponent;
  let fixture: ComponentFixture<ListecommentairesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ListecommentairesComponent]
    });
    fixture = TestBed.createComponent(ListecommentairesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
