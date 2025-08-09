import { Component, input } from '@angular/core';
import { IConta } from '../../compartilhados/conta.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-conta',
  imports: [CurrencyPipe],
  templateUrl: './conta.html',
  styleUrl: './conta.css'
})
export class Conta {
    conta = input.required<IConta>();
}
