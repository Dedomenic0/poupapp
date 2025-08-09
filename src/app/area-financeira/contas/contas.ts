import { Component, input, output } from '@angular/core';
import { IConta } from '../compartilhados/conta.model';
import { Conta } from "./conta/conta";
import { Botao } from "../../compartilhados/botao/botao";
import { Card } from "../compartilhados/card/card";
import { BotaoAdicionarConta } from "./botao-adicionar-conta/botao-adicionar-conta";

@Component({
  selector: 'app-contas',
  imports: [Conta, Card, BotaoAdicionarConta],
  templateUrl: './contas.html',
  styleUrl: './contas.css'
})
export class Contas {
  contas = input.required<IConta[]>();

  novaContaCriada = output<IConta>();
}
