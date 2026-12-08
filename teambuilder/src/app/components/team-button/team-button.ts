import { Component, computed, inject, input } from '@angular/core';
import { PokemonSummary, formatName } from '../../data/pokemon';
import { TeamService } from '../../services/team.service';

@Component({
  imports: [],
  selector: 'app-team-button',
  styleUrl: './team-button.scss',
  templateUrl: './team-button.html',
})
export class TeamButton {
  private teamService = inject(TeamService);

  pokemon = input.required<PokemonSummary>();

  onTeam = computed(() => this.teamService.has(this.pokemon().id));
  full = this.teamService.isFull;

  // screen readers hear "Add pikachu to team" instead of 151 identical "Add to team" buttons
  label = computed(() => {
    const name = formatName(this.pokemon().name);
    if (this.onTeam()) return `Remove ${name} from team`;
    if (this.full()) return `Team is full, can't add ${name}`;
    return `Add ${name} to team`;
  });

  toggle() {
    if (this.onTeam()) {
      this.teamService.remove(this.pokemon().id);
    } else {
      this.teamService.add(this.pokemon());
    }
  }
}