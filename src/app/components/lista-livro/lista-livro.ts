import { Component } from '@angular/core';
import { LivroService } from '../../services/livro'; // 1.importe o servico
import { Livro } from '../../services/livro.interface'; // Importe a interface
// 2. Precimos do @for, que e parte do commonModule (ou vem automatico)
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-lista-livro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-livro.html',
  styleUrl: './lista-livro.css',
})
export class ListaLivroComponent {
  //3. peca o serice no contrutor.
  // Repare que o angular vai entregar a mesma instacia do outro componente
  // (gracas ao providedin: `root`)
  constructor(public livroService: LivroService) {}

  //4. crie um getter para os livros. o html vai chamar isso.
  get livros(): Livro[] {
    return this.livroService.getLivros();
  }

  //5. crie um metodo para remover
  remover(id: number) {
    this.livroService.removerLivro(id);
  }
}
