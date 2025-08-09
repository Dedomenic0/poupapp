import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Apresentacao } from './apresentacao/apresentacao';
import { AreaFinanceira } from './area-financeira/area-financeira';
import { BarraLateral } from './barra-lateral/barra-lateral';

@Component({
  selector: 'app-root',
  imports: [BarraLateral, Apresentacao, AreaFinanceira],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}