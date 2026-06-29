import { Component, inject, input, output } from '@angular/core';
import { EnviaFormulario } from '../../services/envia-formulario';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private enviaFormulario = inject(EnviaFormulario);

  nome = 'João';
  deveMostrar = false;
  items = ['Item 1', 'Item 2', 'Item 3'];


  minhasInformacoes = input<string>();

  informacaoEnviada = output<string>();

  submit() {
    this.enviaFormulario.enviaInformacao('Informação enviada do componente Home');
    this.informacaoEnviada.emit('Informação enviada do componente Home');
  }

}
