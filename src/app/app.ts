import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UsuarioList } from './components/usuario-list/usuario-list';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, UsuarioList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('controle-implantacoes-ui');
}
