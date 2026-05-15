export interface Colaborador {
  id: number;
  primeiroNome: string;
  ultimoNome: string;
  sigla: string;
}

export interface Tarefa {
  id: string;
  descricao: string;
  estado: 'Em curso' | 'Concluido';
  dataConclusao?: string;
  previsao: string;
  colaborador?: Colaborador;
}