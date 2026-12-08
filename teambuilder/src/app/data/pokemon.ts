export interface NamedResource {
  name: string;
  url: string;
}

export interface TypeResponse {
  name: string;
  pokemon: { slot: number; pokemon: NamedResource }[];
}

export interface PokemonSummary {
  id: number;
  name: string;
  types: string[];
  image: string;
}

export const TYPE_NAMES = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice',
  'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
  'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy',
];

// PokéAPI urls end in the id, e.g. https://pokeapi.co/api/v2/pokemon/25/
export function idFromUrl(url: string): number {
  const parts = url.split('/').filter(Boolean);
  return Number(parts[parts.length - 1]);
}

export function artworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

// "mr-mime" -> "mr mime"
export function formatName(name: string): string {
  return name.replace(/-/g, ' ');
}