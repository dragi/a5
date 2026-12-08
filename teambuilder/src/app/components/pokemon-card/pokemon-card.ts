import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PokemonSummary, formatName } from '../../data/pokemon';
import { TypeBadge } from '../type-badge/type-badge';
import { TeamButton } from '../team-button/team-button';

@Component({
  imports: [RouterLink, TypeBadge, TeamButton],
  selector: 'app-pokemon-card',
  styleUrl: './pokemon-card.scss',
  templateUrl: './pokemon-card.html',
})
export class PokemonCard {
  pokemon = input.required<PokemonSummary>();

  dexNumber = computed(() => String(this.pokemon().id).padStart(3, '0'));
  displayName = computed(() => formatName(this.pokemon().name));
}