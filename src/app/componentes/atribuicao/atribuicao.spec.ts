import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Atribuicao } from './atribuicao';

describe('Atribuicao', () => {
  let component: Atribuicao;
  let fixture: ComponentFixture<Atribuicao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Atribuicao],
    }).compileComponents();

    fixture = TestBed.createComponent(Atribuicao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
