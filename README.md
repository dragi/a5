# A5
## Authors
Names: Dragan Kupenov

Emails: dkupenov@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
Angular with Boostrap, PokeAPI


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
Node.js is required.

    cd teambuilder
    npm install
    npx ng serve


3. How long, in hours, did it take you to complete this assignment?
6


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
https://pokeapi.co/docs/v2
https://angular.dev/guide/components
https://angular.dev/guide/signals
https://angular.dev/guide/routing
https://angular.dev/guide/http
https://rxjs.dev/api/index/function/forkJoin
https://getbootstrap.com/docs/5.3/layout/grid/
https://getbootstrap.com/docs/5.3/customize/css-variables/
https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-live


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
N/A


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

11/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.
It uses the font "Press Start 2P" from Google Fonts for headings, navbar and buttons. Its color scheme is red (#d63c3c), cream (#fdf6e3) and charcoal (#2b2d42) with a yellow accent (overriding Bootstrap CSS variables). Also, a 3px charcoal border and offset box-shadow is applied on most components.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
The header and footer are reused on every page. The PokemonCard component is reused for all 151 cards on the Browse page and also on the My Team page. The TypeBadge component is used on cards, the detail page and the team summary, and the TeamButton (add/remove) appears on every card and on the detail page.


9. pages.
There are three pages: a Browse page (/) with the searchable Pokedex, a Detail page (/pokemon/:name) with artwork, description, abilities and base stats, and My Team (/team) showing the user's saved team. Each page has its own browser tab title.


10. interactive feature(s).
Users can search Pokemon by name or number and filter by type with buttons that combine with the search. Also, they can add or remove Pokemon from a team of up to 6 from any card or the detail page. Buttons switch to "Team full" once the team is full and the navbar counter updates instantly. The team page shows a summary of the team's size and types with empty slots left to fill.


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

The site pulls live data from PokeAPI with several requests with parameters. One request gets the list of the first 151 Pokemon, and 18 more run at the same time to get each type, so every card shows its types and searching/filtering works instantly. When the user opens a Pokemon card, several more requests load its stats, abilities and description. The user's team is saved to localStorage as JSON, so they can close the tab and come back later. Without this feature, users would lose their progress and need to start over every time.


### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

I prioritized two principles: accessibility and responsive design.

First, I focused on accessibility for keyboard and screen reader users. For keyboard users, there is a skip link, clear focus outlines and focus moves to the new page after each click is made. Also, when the user adds a new Pokemon, VoiceOver announces it with a message such as "pikachu added to team. 3 of 6." The VoiceOver also announces how many results the user's search found. Since my site heavily relies on visual feedback, adding audial feedback was important to ensure it is accessible to all.

Next, I also made the site responsive, so it works on displays that have different dimensions than mine. When this is detected, the grid responsively goes from 6 columns down to 2 and the navbar collapses into a menu. Finally, the detail page stacks to a more compact layout. This was important to me so that users on their phone or tablet can still enjoy the same site without it being an eyesore.