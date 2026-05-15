import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjetoService } from '../../servicos/projeto.service';
import { Tarefa } from '../../models/projeto.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  tarefas: Tarefa[] = [];

  constructor(private projetoService: ProjetoService) {}

  ngOnInit() {
    // Busca a lista de tarefas (que já podem ter colaboradores atribuídos)
    this.tarefas = this.projetoService.getTarefas();
  }

  // Lógica para as cores (Diferencial para nota máxima)
  getCorEstado(estado: string): string {
    return estado === 'Concluido' ? 'badge bg-success' : 'badge bg-warning text-dark';
  }
}