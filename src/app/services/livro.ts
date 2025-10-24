import { Injectable } from '@angular/core';
import { Livro } from './livro.interface'; //importe a interface do passo 2

//@injectable marca como um servico
// Providein root faz dele um sngleton global

@Injectable({
  providedIn: 'root',
})
export class LivroService {
  //A lista de livros fica AQUI, privada dentro do LivroService
  private livros: Livro[] = [];
  private nextId = 1; // Para gerar ids unicos para os livros

  constructor() {}

  //Metodo para PEGAR (listar) todos os livros
  // (igual ao exemplo `listar()` da aula)
  getLivros(): Livro[] {
    return this.livros;
  }

  // Metodo para adicionar um livro
  adicionarLivro(titulo: string) {
    if (!titulo) return; //Nao adiciona se o titulo estiver vazio

    const novoLivro: Livro = {
      id: this.nextId++,
      titulo: titulo,
    };
    this.livros.push(novoLivro);
    console.log('Livro adicionado:', novoLivro);
    console.log('Lista atual:', this.livros);
  }

  //Metodo para remover um livro pelo id
  removerLivro(id: number) {
    //`filter` criar um novo array com todos os itens. exceto oque queromos remover
    this.livros = this.livros.filter((livro) => livro.id !== id);
    console.log('Lista apos remover:', this.livros);
  }
}
