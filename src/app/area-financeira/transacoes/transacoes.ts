import { Component, input, output } from '@angular/core';
import { Transacao } from "./transacao/transacao";
import { ITransacao } from '../compartilhados/transacao.model';
import { Card } from "../compartilhados/card/card";
import { BotaoAdicionarTransacao } from "./botao-adicionar-transacao/botao-adicionar-transacao";
import { IConta } from '../compartilhados/conta.model';

@Component({
  selector: 'app-transacoes',
  imports: [Transacao, Card, BotaoAdicionarTransacao],
  templateUrl: './transacoes.html',
  styleUrl: './transacoes.css'
})
export class Transacoes {
  transacoes = input.required<ITransacao[]>();

  contas = input.required<IConta[]>();

  transaCriada = output<ITransacao>();
}
