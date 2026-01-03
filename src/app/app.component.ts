import { Component, OnInit } from '@angular/core';
import { PokemonService } from './services/pokemon.service';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  pokemons: any[] = [];          // Nossa "fonte da verdade" (vinda do Java)
  pokemonsFiltrados: any[] = [];  // Lista para a busca

  // Configurações de Paginação (12 itens = 4 colunas x 3 linhas)
  paginaAtual: number = 1;
  itensPorPagina: number = 12;

  constructor(private pokemonService: PokemonService) {}

  ngOnInit(): void {
  console.log("Atenção! O Angular está tentando ler desta URL:", environment.apiUrl);
  this.carregarPokemons();
}

  carregarPokemons() {
  this.pokemonService.listAll().subscribe({
    next: (dados: any[]) => {
      // Mapeamos os dados para que o HTML sempre receba o mesmo padrão
      this.pokemons = dados.map(p => {
        return {
          // Se p.name for um objeto (remoto), pega o english. Se for string (local), usa ela mesma.
          name: typeof p.name === 'object' ? p.name.english : p.name,

          // Se p.type for um array (remoto), junta com barra. Senão usa a string (local).
          type: Array.isArray(p.type) ? p.type.join('/') : p.type,

          pokedexNumber: p.id || p.pokedexNumber,

          // O GitHub não traz a imagem pronta, então montamos a URL usando o ID
          imageUrl: p.imageUrl || `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.id || p.pokedexNumber}.png`
        };
      });

      this.pokemonsFiltrados = this.pokemons;
      console.log('Dados processados:', this.pokemonsFiltrados);
    },
    error: (err) => console.error('Erro ao carregar dados:', err)
  });
}

  // Lógica de Filtro: Reseta para a página 1 ao buscar
  filtrar(event: any) {
    const termo = event.target.value.toLowerCase();
    this.pokemonsFiltrados = this.pokemons.filter(p =>
      p.name.toLowerCase().includes(termo)
    );
    this.paginaAtual = 1;
  }

  // GETTER: Retorna apenas os 12 Pokémons da página atual
  get pokemonsPaginados() {
    const inicio = (this.paginaAtual - 1) * this.itensPorPagina;
    const fim = inicio + this.itensPorPagina;
    return this.pokemonsFiltrados.slice(inicio, fim);
  }

  // GETTER: Calcula o total de páginas dinamicamente
  get totalPaginas() {
    return Math.ceil(this.pokemonsFiltrados.length / this.itensPorPagina) || 1;
  }

  mudarPagina(direcao: number) {
    this.paginaAtual += direcao;
    window.scrollTo(0, 0); // Volta para o topo ao mudar de página
  }
}
