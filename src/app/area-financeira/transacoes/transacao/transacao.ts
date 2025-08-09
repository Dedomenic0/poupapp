import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { ITransacao, TipoTransacao } from '../../compartilhados/transacao.model';
import { DestaqueValorNumericoDirective } from '../../../compartilhados/destaque-valor-numerico.directive';

@Component({
  selector: 'app-transacao',
  imports: [CurrencyPipe, DatePipe, DestaqueValorNumericoDirective],
  templateUrl: './transacao.html',
  styleUrl: './transacao.css'
})
export class Transacao {
  transacao = input.required<ITransacao>();

  valor = computed(() => {
    if (this.transacao().tipo === TipoTransacao.SAQUE) {
      return -this.transacao().valor;
    }

    return this.transacao().valor;
  });
}
