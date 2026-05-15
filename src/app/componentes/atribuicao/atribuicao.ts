import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjetoService } from '../../servicos/projeto.service';
import { Tarefa, Colaborador } from '../../models/projeto.model';

@Component({
  selector: 'app-atribuicao',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './atribuicao.html'
})
export class AtribuicaoComponent implements OnInit {
  tarefas: Tarefa[] = [];
  colaboradores: Colaborador[] = [];
  
  // Variáveis para guardar o que selecionamos nos dropdowns
  idTarefaSelecionada: string = '';
  idColaboradorSelecionado: number = 0;

  constructor(private projetoService: ProjetoService) {}

  ngOnInit() {
    // Carrega as listas assim que a página abre
    this.tarefas = this.projetoService.getTarefas();
    this.colaboradores = this.projetoService.getColaboradores();
  }

  executarAtribuicao() {
    const colaborador = this.colaboradores.find(c => c.id == this.idColaboradorSelecionado);
    
    if (this.idTarefaSelecionada && colaborador) {
      this.projetoService.atribuirTarefa(this.idTarefaSelecionada, colaborador);
      alert(`Sucesso! A tarefa ${this.idTarefaSelecionada} foi entregue a ${colaborador.primeiroNome}`);
    } else {
      alert('Por favor, selecione uma tarefa e um colaborador!');
    }
  }
}