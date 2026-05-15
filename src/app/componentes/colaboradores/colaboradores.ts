import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Obrigatório para ngModel
import { ProjetoService } from '../../servicos/projeto.service';
import { Colaborador } from '../../models/projeto.model';

@Component({
  selector: 'app-colaboradores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './colaboradores.html',
  styleUrl: './colaboradores.css'
})
export class ColaboradoresComponent {
  // Objeto temporário para o formulário
  novo: Colaborador = { id: 0, primeiroNome: '', ultimoNome: '', sigla: '' };
  
  colaboradores: Colaborador[] = [];

  constructor(private projetoService: ProjetoService) {
    this.colaboradores = this.projetoService.getColaboradores();
  }

  adicionar() {
    // Para nota 20: gerar sigla automática se estiver vazia
    if (!this.novo.sigla && this.novo.primeiroNome) {
      this.novo.sigla = this.novo.primeiroNome[0] + (this.novo.ultimoNome[0] || '');
      this.novo.sigla = this.novo.sigla.toUpperCase();
    }

    this.projetoService.adicionarColaborador({ ...this.novo });
    
    // Limpar campos
    this.novo = { id: 0, primeiroNome: '', ultimoNome: '', sigla: '' };
  }
}