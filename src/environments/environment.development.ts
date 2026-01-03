export const environment = {
  production: false,

  // A "CHAVE": Basta comentar uma e descomentar a outra.
  // O TypeScript não vai mais reclamar porque 'apiUrl' sempre existirá.

  // OPÇÃO 1: LOCAL
  apiUrl: 'http://localhost:8080/pokemons',

  // OPÇÃO 2: REMOTO
  // apiUrl: 'https://raw.githubusercontent.com/fanzeyi/pokemon.json/master/pokedex.json'
};
