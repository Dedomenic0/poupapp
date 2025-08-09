import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { DestaqueValorNumericoDirective } from '../../compartilhados/destaque-valor-numerico.directive';
import { Card } from "../compartilhados/card/card";

@Component({
  selector: 'app-saldo',
  imports: [CurrencyPipe, DestaqueValorNumericoDirective, Card],
  templateUrl: './saldo.html',
  styleUrl: './saldo.css'
})
export class Saldo {
  saldo = input.required<number>();
}
