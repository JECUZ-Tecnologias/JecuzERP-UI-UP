import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';

interface Usuario {
  id: number;
  nome: string;
  email: string;
  perfilAtual: Perfil;
  perfilSelecionado?: Perfil; // Perfil temporário para edição
}

type Perfil = 'Admin' | 'Operador' | 'Visualizador';

@Component({
  selector: 'app-configuracoes',
  imports: [CommonModule, MatCardModule, MatFormFieldModule , FormsModule],
  templateUrl: './configuracoes.html',
  styleUrl: './configuracoes.scss',
})
export class Configuracoes implements OnInit {
  usuarios: Usuario[] = [];
  perfis: Perfil[] = ['Admin', 'Operador', 'Visualizador'];
  
  // Pesquisa
  searchQuery: string = '';

  // Alertas
  showAlert: boolean = false;
  alertMessage: string = '';
  alertType: 'success' | 'error' = 'success';

  // Contadores
  totalAdmin: number = 0;
  totalOperador: number = 0;
  totalVisualizador: number = 0;

  // Controle de edição
  usuarioEditando: number | null = null;

  ngOnInit(): void {
    this.carregarUsuarios();
    this.atualizarContadores();
  }

  carregarUsuarios(): void {
    this.usuarios = [
      { id: 1, nome: 'Augusto Carlos', email: 'augustoaccarlos@jecuz.com', perfilAtual: 'Admin' },
      { id: 2, nome: 'Moisés Bumba', email: 'moisesbumba@jecuz.com', perfilAtual: 'Operador' },
      { id: 3, nome: 'Marcelino', email: 'marcelino@jecuz.com', perfilAtual: 'Visualizador' },
      { id: 4, nome: 'Luzembo Fernando', email: 'luzembo@jecuz.com', perfilAtual: 'Operador' }
    ];
    
    this.usuarios.forEach(usuario => {
      usuario.perfilSelecionado = usuario.perfilAtual;
    });
    
    this.atualizarContadores();
  }

  // Filtro de pesquisa
  get filteredUsuarios(): Usuario[] {
    return this.usuarios.filter(u =>
      u.nome.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      u.perfilAtual.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  atualizarContadores(): void {
    this.totalAdmin = this.usuarios.filter(usuario => usuario.perfilAtual === 'Admin').length;
    this.totalOperador = this.usuarios.filter(usuario => usuario.perfilAtual === 'Operador').length;
    this.totalVisualizador = this.usuarios.filter(usuario => usuario.perfilAtual === 'Visualizador').length;
  }

  selecionarPerfil(usuario: Usuario, perfil: Perfil): void {
    usuario.perfilSelecionado = perfil;
  }

  salvarAlteracoes(usuario: Usuario): void {
    if (!usuario.perfilSelecionado || usuario.perfilSelecionado === usuario.perfilAtual) return;

    const perfilAnterior = usuario.perfilAtual;
    usuario.perfilAtual = usuario.perfilSelecionado;
    this.atualizarContadores();
    this.usuarioEditando = null;

    alert(`Perfil de ${usuario.nome} alterado de ${perfilAnterior} para ${usuario.perfilAtual}`);
    this.mostrarAlerta(`Perfil de <strong>${usuario.nome}</strong> alterado de <strong>${perfilAnterior}</strong> para <strong>${usuario.perfilAtual}</strong>`);
  }

  cancelarEdicao(usuario: Usuario): void {
    usuario.perfilSelecionado = usuario.perfilAtual;
    this.usuarioEditando = null;
  }

  editarUsuario(usuarioId: number): void {
    this.usuarioEditando = usuarioId;
  }

  mostrarAlerta(mensagem: string): void {
    this.alertMessage = mensagem;
    this.alertType = 'success';
    this.showAlert = true;
    setTimeout(() => { this.showAlert = false; }, 5000);
  }

  fecharAlerta(): void {
    this.showAlert = false;
  }

  getPerfilClass(perfil: Perfil): string {
    switch (perfil) {
      case 'Admin':
        return 'perfil-admin';
      case 'Operador': 
        return 'perfil-operador';
      case 'Visualizador': 
        return 'perfil-visualizador';
      default: return 'perfil-default';
    }
  }

  hasChanges(usuario: Usuario): boolean {
    return usuario.perfilSelecionado !== usuario.perfilAtual;
  }
}
