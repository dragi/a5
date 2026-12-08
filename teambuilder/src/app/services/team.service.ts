import { Injectable, computed, signal } from '@angular/core';
import { PokemonSummary } from '../data/pokemon';

const STORAGE_KEY = 'teambuilder.team';
export const MAX_TEAM_SIZE = 6;

@Injectable({
  providedIn: 'root'
})
export class TeamService {
  private teamSignal = signal<PokemonSummary[]>(this.load());

  team = this.teamSignal.asReadonly();
  isFull = computed(() => this.teamSignal().length >= MAX_TEAM_SIZE);

  has(id: number): boolean {
    return this.teamSignal().some((p) => p.id === id);
  }

  add(pokemon: PokemonSummary) {
    if (this.isFull() || this.has(pokemon.id)) {
      return;
    }
    this.teamSignal.update((team) => [...team, pokemon]);
    this.save();
  }

  remove(id: number) {
    this.teamSignal.update((team) => team.filter((p) => p.id !== id));
    this.save();
  }

  private save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.teamSignal()));
  }

  private load(): PokemonSummary[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      // corrupted data shouldn't break the app, just start fresh
      return [];
    }
  }
}