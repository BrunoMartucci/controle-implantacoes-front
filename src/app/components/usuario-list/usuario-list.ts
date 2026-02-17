import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UsuarioService, Usuario } from '../../services/usuario.service';

@Component({
  selector: 'app-usuario-list',
  standalone: true,
  imports: [CommonModule, RouterModule], // 👈 ADICIONE AQUI
  templateUrl: './usuario-list.html',
  styleUrl: './usuario-list.css'
})
export class UsuarioList implements OnInit {

  usuarios: Usuario[] = [];

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.usuarioService.listar().subscribe({
      next: (data: Usuario[]) => {
        console.log("USUÁRIOS RECEBIDOS:", data);
        this.usuarios = data;
      },
      error: (err: any) => {
        console.error('Erro ao buscar usuários', err);
      }
    });
  }

}
