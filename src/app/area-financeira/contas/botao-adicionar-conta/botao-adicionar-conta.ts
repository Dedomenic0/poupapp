import { Component, output, signal } from '@angular/core';
import { Botao } from "../../../compartilhados/botao/botao";
import { Modal } from "../../../compartilhados/modal/modal";
import { FormsModule } from '@angular/forms';
import { IConta } from '../../compartilhados/conta.model';

@Component({
  selector: 'app-botao-adicionar-conta',
  imports: [Botao, Modal, FormsModule],
  templateUrl: './botao-adicionar-conta.html',
  styleUrl: './botao-adicionar-conta.css'
})
export class BotaoAdicionarConta {
  modalAberto = signal(false);

  novaContaCriada = output<IConta>()

  novaContaForm = {
    nome: '',
    saldo: ''
  }

  abrirModal() {
    this.modalAberto.set(true)
  }

  aoSubmeter() {
    const novaConta = new IConta(
      this.novaContaForm.nome,
      Number(this.novaContaForm.saldo)
    )

    this.novaContaCriada.emit(novaConta);
    this.modalAberto.set(false);
  }
}
