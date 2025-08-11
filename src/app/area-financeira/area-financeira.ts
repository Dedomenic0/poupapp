import { Component, computed, output, signal } from '@angular/core';
import { Contas } from "./contas/contas";
import { Transacoes } from "./transacoes/transacoes";
import { Saldo } from "./saldo/saldo";
import { IConta } from './compartilhados/conta.model';
import { ITransacao, TipoTransacao } from './compartilhados/transacao.model';

@Component({
  selector: 'app-area-financeira',
  imports: [Contas, Transacoes, Saldo],
  templateUrl: './area-financeira.html',
  styleUrl: './area-financeira.css'
})
export class AreaFinanceira {
saldo = 70;

  transacoes = signal<ITransacao[]>([
    {
      id: '5',
      nome: '',
      tipo: TipoTransacao.SAQUE,
      valor: 200,
      data: new Date('2025-02-20T00:00'),
      conta: 'Switch Bank'
    },
    {
      id: '4',
      nome: 'Almoço',
      tipo: TipoTransacao.SAQUE,
      valor: 40,
      data: new Date('2025-01-15T00:00'),
      conta: 'Bytebank'
    },
    {
      id: '3',
      nome: '',
      tipo: TipoTransacao.DEPOSITO,
      valor: 400,
      data: new Date('2025-01-10T00:00'),
      conta: 'Bytebank'
    },
    {
      id: '2',
      nome: 'Freela (2ª parte)',
      tipo: TipoTransacao.DEPOSITO,
      valor: 200,
      data: new Date('2024-10-01T00:00'),
      conta: 'Anybank'
    },
    {
      id: '1',
      nome: 'Freela (1ª parte)',
      tipo: TipoTransacao.DEPOSITO,
      valor: 100,
      data: new Date('2024-10-01T00:00'),
      conta: 'Anybank'
    },
  ]);

  contasComSaldoInicial = signal<IConta[]>([
    {
      nome: 'Anybank',
      saldo: 1000,
    },
    {
      nome: 'Bytebank',
      saldo: 20,
    },
    {
      nome: 'Switch Bank',
      saldo: 0,
    },
  ]);

  contas = computed(() => {
    return this.contasComSaldoInicial().map((conta) => {
      const saldoAtualizado = this.calculaSaldoAtualizado(conta);

      return { ...conta, saldo: saldoAtualizado };
    })
  })

  calculaSaldoAtualizado(contaInicial: IConta) {
    const transacoesDaConta = this.transacoes().filter((transacao) => {
      return transacao.conta === contaInicial.nome;
    });

    const novoSaldo = transacoesDaConta.reduce((acc, transacao) => {
      switch (transacao.tipo) {
        case TipoTransacao.DEPOSITO:
          return acc + transacao.valor;

        case TipoTransacao.SAQUE:
          return acc - transacao.valor;
        
        case TipoTransacao.ENVIO:
          return acc - transacao.valor;
        
        default:
          transacao.tipo satisfies never;
          throw new Error("Tipo de transação não identificado.")
      }
    }, contaInicial.saldo)

    return novoSaldo;
  }

  processarTransacao(transacao: ITransacao) {
    this.transacoes.update((transacoes) => [transacao, ...transacoes])
  }

  processarConta(conta: IConta) {
    this.contasComSaldoInicial.update((contas) => [conta, ...contas])
  }
}
