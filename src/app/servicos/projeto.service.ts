import { Injectable } from '@angular/core';
import { Colaborador, Tarefa } from '../models/projeto.model';

@Injectable({ providedIn: 'root' })
export class ProjetoService {
  private colaboradores: Colaborador[] = [];
  private tarefas: Tarefa[] = [
    { id: '#01', descricao: 'Fazer Back-up servidor', estado: 'Em curso', previsao: '25/04/2026' },
    { id: '#02', descricao: 'Instalação de um docker', estado: 'Concluido', dataConclusao: '24/04/2026', previsao: '25/04/2026' }
  ];

  constructor() {
    // Ao iniciar, tenta ler o que está guardado no browser
    const salvos = localStorage.getItem('colaboradores_dwm');
    if (salvos) {
      this.colaboradores = JSON.parse(salvos);
    }
    
    // Tenta ler também as tarefas (para não perder as atribuições que fizeste)
    const tarefasSalvas = localStorage.getItem('tarefas_dwm');
    if (tarefasSalvas) {
      this.tarefas = JSON.parse(tarefasSalvas);
    }
  }

  getColaboradores() { return this.colaboradores; }

  adicionarColaborador(novo: Colaborador) {
    this.colaboradores.push(novo);
    this.guardarTudo();
  }

  getTarefas() { return this.tarefas; }

  atribuirTarefa(idTarefa: string, colaborador: Colaborador) {
    const tarefa = this.tarefas.find(t => t.id === idTarefa);
    if (tarefa) {
      tarefa.colaborador = colaborador;
      this.guardarTudo();
    }
  }

  // Função auxiliar para salvar no LocalStorage
  private guardarTudo() {
    localStorage.setItem('colaboradores_dwm', JSON.stringify(this.colaboradores));
    localStorage.setItem('tarefas_dwm', JSON.stringify(this.tarefas));
  }
}