import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BotaoAdicionarConta } from './botao-adicionar-conta';

describe('BotaoAdicionarConta', () => {
  let component: BotaoAdicionarConta;
  let fixture: ComponentFixture<BotaoAdicionarConta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotaoAdicionarConta]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BotaoAdicionarConta);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
