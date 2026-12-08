import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TeamService, MAX_TEAM_SIZE } from '../../services/team.service';
import { PokemonCard } from '../../components/pokemon-card/pokemon-card';
import { TypeBadge } from '../../components/type-badge/type-badge';

@Component({
  imports: [RouterLink, PokemonCard, TypeBadge],
  selector: 'app-team',
  styleUrl: './team.scss',
  templateUrl: './team.html',
})
export class Team {
  private teamService = inject(TeamService);

  team = this.teamService.team;
  maxSize = MAX_TEAM_SIZE;

  // every type on the team, no duplicates
  teamTypes = computed(() => [...new Set(this.team().flatMap((p) => p.types))]);

  emptySlots = computed(() => Array(MAX_TEAM_SIZE - this.team().length).fill(0));
}