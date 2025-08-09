import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BotaoAdicionarTransacao } from './botao-adicionar-transacao';

describe('BotaoAdicionarTransacao', () => {
  let component: BotaoAdicionarTransacao;
  let fixture: ComponentFixture<BotaoAdicionarTransacao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotaoAdicionarTransacao]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BotaoAdicionarTransacao);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
