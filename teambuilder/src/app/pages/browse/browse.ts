import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonSummary, TYPE_NAMES, formatName } from '../../data/pokemon';
import { PokemonCard } from '../../components/pokemon-card/pokemon-card';

@Component({
  imports: [PokemonCard],
  selector: 'app-browse',
  styleUrl: './browse.scss',
  templateUrl: './browse.html',
})
export class Browse implements OnInit {
  private pokemonService = inject(PokemonService);

  allPokemon = signal<PokemonSummary[]>([]);
  loading = signal(true);
  error = signal(false);
  search = signal('');
  selectedType = signal<string | null>(null);

  // only show filter buttons for types that at least one of the 151 has
  availableTypes = computed(() =>
    TYPE_NAMES.filter((type) => this.allPokemon().some((p) => p.types.includes(type)))
  );

  filtered = computed(() => {
    const term = this.search().trim().toLowerCase();
    const type = this.selectedType();

    return this.allPokemon().filter((p) => {
      const matchesSearch = !term || formatName(p.name).includes(term) || String(p.id) === term;
      const matchesType = !type || p.types.includes(type);
      return matchesSearch && matchesType;
    });
  });

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set(false);

    this.pokemonService.getAllPokemon().subscribe({
      next: (pokemon) => {
        this.allPokemon.set(pokemon);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  onSearch(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }

  toggleType(type: string) {
    this.selectedType.update((current) => (current === type ? null : type));
  }

  clearFilters() {
    this.search.set('');
    this.selectedType.set(null);
  }
}