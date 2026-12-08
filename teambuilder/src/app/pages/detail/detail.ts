import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { forkJoin } from 'rxjs';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonDetail, PokemonSummary, artworkUrl, formatName } from '../../data/pokemon';
import { TypeBadge } from '../../components/type-badge/type-badge';
import { TeamButton } from '../../components/team-button/team-button';

const STAT_LABELS: Record<string, string> = {
  'hp': 'HP',
  'attack': 'Attack',
  'defense': 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  'speed': 'Speed',
};
const MAX_STAT = 255;

@Component({
  imports: [RouterLink, TypeBadge, TeamButton],
  selector: 'app-detail',
  styleUrl: './detail.scss',
  templateUrl: './detail.html',
})
export class Detail implements OnInit {
  private route = inject(ActivatedRoute);
  private pokemonService = inject(PokemonService);
  private title = inject(Title);

  pokemon = signal<PokemonDetail | null>(null);
  genus = signal('');
  description = signal('');
  loading = signal(true);
  error = signal(false);

  displayName = computed(() => formatName(this.pokemon()?.name ?? ''));
  dexNumber = computed(() => String(this.pokemon()?.id ?? 0).padStart(3, '0'));
  image = computed(() => artworkUrl(this.pokemon()?.id ?? 0));

  types = computed(() =>
    [...(this.pokemon()?.types ?? [])]
      .sort((a, b) => a.slot - b.slot)
      .map((t) => t.type.name)
  );

  abilities = computed(() =>
    (this.pokemon()?.abilities ?? [])
      .map((a) => formatName(a.ability.name) + (a.is_hidden ? ' (hidden)' : ''))
      .join(', ')
  );

  stats = computed(() =>
    (this.pokemon()?.stats ?? []).map((s) => ({
      label: STAT_LABELS[s.stat.name] ?? s.stat.name,
      value: s.base_stat,
      percent: Math.round((s.base_stat / MAX_STAT) * 100),
    }))
  );

  statTotal = computed(() => this.stats().reduce((sum, s) => sum + s.value, 0));

  summary = computed<PokemonSummary | null>(() => {
    const p = this.pokemon();
    return p ? { id: p.id, name: p.name, types: this.types(), image: this.image() } : null;
  });
  
  ngOnInit() {
    const name = this.route.snapshot.paramMap.get('name') ?? '';

    forkJoin([
      this.pokemonService.getPokemon(name),
      this.pokemonService.getSpecies(name),
    ]).subscribe({
      next: ([pokemon, species]) => {
        this.pokemon.set(pokemon);

        const genus = species.genera.find((g) => g.language.name === 'en');
        this.genus.set(genus?.genus ?? '');

        // older games' text has line breaks / form feeds baked in
        const entry = species.flavor_text_entries.find((e) => e.language.name === 'en');
        this.description.set(entry ? entry.flavor_text.replace(/[\n\f\r]/g, ' ') : '');

        const titleName = this.displayName().replace(/\b\w/g, (c) => c.toUpperCase());
        this.title.setTitle(`${titleName} | Team Builder`);

        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }
}