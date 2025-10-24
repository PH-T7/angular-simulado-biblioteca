import { Routes } from '@angular/router';
// importe seus componentes
import { CadastroLivroComponent } from './components/cadastro-livro/cadastro-livro';
import { ListaLivroComponent } from './components/lista-livro/lista-livro';

export const routes: Routes = [
  //Configurando as rotas da aula 02
  { path: 'cadastrar', component: CadastroLivroComponent },
  { path: 'listar', component: ListaLivroComponent },

  //Isso e opcional mais redireciona a rota vazia para a lista
  { path: '', redirectTo: 'listar', pathMatch: 'full' },
];
