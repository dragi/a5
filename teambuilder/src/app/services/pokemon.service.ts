import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map, of, tap } from 'rxjs';
import {
  NamedResource, PokemonDetail, PokemonSummary, SpeciesResponse, TYPE_NAMES, TypeResponse,
  artworkUrl, idFromUrl,
} from '../data/pokemon';

const API = 'https://pokeapi.co/api/v2';
const POKEDEX_SIZE = 151;

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private http = inject(HttpClient);
  private cache: PokemonSummary[] | null = null;

  getAllPokemon(): Observable<PokemonSummary[]> {
    if (this.cache) {
      return of(this.cache);
    }

    const list$ = this.http.get<{ results: NamedResource[] }>(`${API}/pokemon`, {
      params: { limit: POKEDEX_SIZE },
    });
    const types$ = forkJoin(
      TYPE_NAMES.map((type) => this.http.get<TypeResponse>(`${API}/type/${type}`))
    );

    return forkJoin([list$, types$]).pipe(
      map(([list, types]) => this.buildSummaries(list.results, types)),
      tap((summaries) => (this.cache = summaries))
    );
  }

    getPokemon(name: string): Observable<PokemonDetail> {
    return this.http.get<PokemonDetail>(`${API}/pokemon/${name}`);
  }

  getSpecies(name: string): Observable<SpeciesResponse> {
    return this.http.get<SpeciesResponse>(`${API}/pokemon-species/${name}`);
  }

  private buildSummaries(list: NamedResource[], types: TypeResponse[]): PokemonSummary[] {
    // name -> [{ slot, type }] so we know each pokemon's primary/secondary type
    const typesByName = new Map<string, { slot: number; type: string }[]>();

    for (const type of types) {
      for (const entry of type.pokemon) {
        const existing = typesByName.get(entry.pokemon.name) ?? [];
        existing.push({ slot: entry.slot, type: type.name });
        typesByName.set(entry.pokemon.name, existing);
      }
    }

    return list.map((result) => {
      const id = idFromUrl(result.url);
      const pokemonTypes = (typesByName.get(result.name) ?? [])
        .sort((a, b) => a.slot - b.slot)
        .map((entry) => entry.type);

      return { id, name: result.name, types: pokemonTypes, image: artworkUrl(id) };
    });
  }
}