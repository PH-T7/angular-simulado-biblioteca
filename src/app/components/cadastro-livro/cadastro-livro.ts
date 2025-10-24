import { Component } from '@angular/core';
import { LivroService } from '../../services/livro'; //1. Importe o servico
import { FormsModule } from '@angular/forms'; //2. importe o FormsModule

@Component({
  selector: 'app-cadastro-livro',
  standalone: true,
  //3. adicione formsmodule aos imports do componente
  imports: [FormsModule],
  templateUrl: './cadastro-livro.html',
  styleUrl: './cadastro-livro.css',
})
export class CadastroLivroComponent {
  //4. Crie uma propriedade para `ligar` ao input do html
  tituloLivro: string = '';

  constructor(private livroService: LivroService) {}

  cadastrar() {
    this.livroService.adicionarLivro(this.tituloLivro);
    this.tituloLivro = ''; //Limpa o campo apos cadastrar
  }
}
