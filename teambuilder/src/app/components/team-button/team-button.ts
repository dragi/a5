import { Component, computed, inject, input } from '@angular/core';
import { PokemonSummary, formatName } from '../../data/pokemon';
import { TeamService, MAX_TEAM_SIZE } from '../../services/team.service';
import { AnnouncerService } from '../../services/announcer.service';

@Component({
  imports: [],
  selector: 'app-team-button',
  styleUrl: './team-button.scss',
  templateUrl: './team-button.html',
})
export class TeamButton {
  private teamService = inject(TeamService);
  private announcer = inject(AnnouncerService);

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
    const name = formatName(this.pokemon().name);

    if (this.onTeam()) {
      this.teamService.remove(this.pokemon().id);
      this.announcer.announce(`${name} removed from team. ${this.teamService.team().length} of ${MAX_TEAM_SIZE}.`);
    } else {
      this.teamService.add(this.pokemon());
      this.announcer.announce(`${name} added to team. ${this.teamService.team().length} of ${MAX_TEAM_SIZE}.`);
    }
  }
}