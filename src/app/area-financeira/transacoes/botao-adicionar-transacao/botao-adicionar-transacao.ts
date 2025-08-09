import { Component, effect, ElementRef, inject, input, output, signal, viewChild } from '@angular/core';
import { Botao } from "../../../compartilhados/botao/botao";
import { Modal } from "../../../compartilhados/modal/modal";
import { FormsModule } from '@angular/forms';
import { ITransacao, TipoTransacao } from '../../compartilhados/transacao.model';
import { KeyValuePipe } from '@angular/common';
import { IConta } from '../../compartilhados/conta.model';

@Component({
  selector: 'app-botao-adicionar-transacao',
  imports: [Botao, Modal, FormsModule, KeyValuePipe],
  templateUrl: './botao-adicionar-transacao.html',
  styleUrl: './botao-adicionar-transacao.css'
})
export class BotaoAdicionarTransacao {
  modalAberto = signal(false);

  novaTransacaoForm = {
    nome: '',
    tipo: '',
    valor: '',
    data: '',
    conta: ''
  }

  contas = input.required<IConta[]>()

  tipoTransacao = TipoTransacao;

  // constructor() {
  //   effect(() => {
  //     console.log(this.modalAberto());
  //   })
  // }

  transacaoCriada = output<ITransacao>()

  abrirModal() {
    this.modalAberto.set(true);
  }

  aoSubmeter() {
    const novaTransacao = new ITransacao(
      this.novaTransacaoForm.nome,
      this.novaTransacaoForm.tipo as TipoTransacao,
      Number(this.novaTransacaoForm.valor),
      this.novaTransacaoForm.data,
      this.novaTransacaoForm.conta,
    )

    this.transacaoCriada.emit(novaTransacao);
    this.modalAberto.set(false);
  }
}
