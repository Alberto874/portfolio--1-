# Orbit Studio — Web Design Portfolio

> A neo-psychedelic portfolio with an immersive space-inspired visual system, seven interactive mini-projects, three JavaScript showcases, and a playable canvas arcade game.

## Student and live site

- **Student name:** Add your first name and last initial before submitting.
- **Live GitHub Pages site:** Add the published URL here after enabling GitHub Pages.
- **Repository:** `portfolio-styled` (or another clear repository name you choose)

## Design direction

- **Chosen graphic design style:** Psychedelic, interpreted as a modern neo-psychedelic digital universe.
- **Design approach:** Surreal orbital graphics, layered circles, expressive display typography, saturated color accents, subtle motion, and high-contrast readable text. The same system is used on the home page and each project demo.
- **Core color palette (5 colors):**
  - Midnight — `#090916`
  - Warm cream — `#FFF6E7`
  - Electric aqua — `#6EF7E2`
  - Neon pink — `#FF5CC8`
  - Acid lime — `#D9FF66`
- **Fonts:** Syne (display headings) and Space Grotesk (body text and interface).
- **Responsive layout:** CSS grid and flex layouts, a mobile navigation menu, and media queries for smaller screens.

The style choice is based on Looka's *Graphic Design Styles: A Visual Guide From Modern to Contemporary*, which includes Psychedelic as one of its listed graphic design styles: https://looka.com/blog/graphic-design-styles/.

## Projects included

These seven original mini-demos were created as part of this portfolio build. They are real working examples, not screenshots of previous class assignments. If your teacher expects six projects you completed earlier in the school year, replace or rename the examples so the archive accurately represents your own class work.

1. **Orbit Study** — An orbital poster with a button that changes its visual state. Practices layered shapes, gradients, and JavaScript class/style updates.
2. **Type Tide** — A typography composition with three switchable moods. Practices CSS classes and simple interaction state.
3. **Shape Garden** — A geometric playground that adds and resets shapes. Practices arrays and repeated visual elements.
4. **Array Arcade** — Adds and updates skills in an array. Demonstrates array creation, index access, updating an element, `push()`, `.length`, and passing an array into a rendering function.
5. **Prompt Orb** — Combines random choices from mood, color, and shape arrays. Demonstrates variables, functions, arrays, and `Math.random()`.
6. **Color Frequency** — Generates a new five-color set from an array of color objects. Demonstrates array copying, shuffling, functions, and DOM updates.
7. **Orbital Run** — A playable Canvas arcade game. Steer an aqua glider, collect 12 energy shards, avoid pink hazards, protect three shields, and finish before the 60-second timer ends. The game demonstrates variables, arrays, objects, functions, loops, keyboard/touch input, collision detection, and `requestAnimationFrame()`. The best score is saved locally in the visitor’s browser.

Each project card links to its live experiment and source code. The core JavaScript showcases are **Array Arcade**, **Prompt Orb**, and **Orbital Run**; Array Arcade and Prompt Orb are also embedded on the portfolio home page.

## Personalize before publishing

1. Open `js/config.js`.
2. Set `displayName` to your first name and last initial.
3. Set `schoolEmail` to your school email address.
4. Set `githubProfile` to your public GitHub profile URL, such as `https://github.com/your-username`.
5. In this README, replace the student-name line and add the published GitHub Pages URL.

Only publish the school email and public GitHub profile required by the assignment. Do not add a phone number, home address, or other private information.

## JavaScript features

### 1. Array Arcade

The `skills` array starts with three values. `renderSkills(skillArray)` receives the array as a parameter, clears the old list, loops through the current items, and updates the display. The Add button uses `push()` to add another skill. The Update button changes `skills[0]`. The count reads `skillArray.length` so the number changes as the array grows.

### 2. Prompt Orb

The prompt generator stores moods, colors, and shapes in three arrays. `pickRandom(options)` selects one item from any array. `createPrompt()` calls that function three times and combines the results into a sentence. The button runs the function again to generate a different prompt.

### 3. Orbital Run

The game uses an `objects` array to store the energy shards and hazards currently on screen, plus a `particles` array for small visual effects. Each object has properties such as `x`, `y`, `speed`, and `type`. The `updateGame()` function moves objects, `collides()` checks whether the player touches an item, and `drawScene()` paints the world on the canvas. Arrow keys or A/D move the glider; touch buttons provide mobile controls. The game loop uses `requestAnimationFrame()` to update and draw each frame.

### Portfolio interaction

The home page also stores project-card information in a JavaScript array and passes it into `renderProjects(projectList, activeFilter)`. The Visual Design and JavaScript filters update which cards appear and change the visible project count. A scroll-progress line and small reveal transitions add motion without hiding the page when JavaScript is disabled.

## File structure

```text
portfolio-styled/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── config.js
│   ├── main.js
│   ├── orbit-poster.js
│   ├── type-tide.js
│   ├── shape-garden.js
│   ├── array-arcade.js
│   ├── prompt-orb.js
│   ├── color-frequency.js
│   └── orbital-run.js
├── images/
│   ├── avatar-orbit.svg
│   ├── favicon.svg
│   ├── orbital-run.svg
│   └── seven project thumbnails
└── projects/
    └── six standalone demo pages
```

## Prompts used and AI credit

- **AI used:** ChatGPT by OpenAI (GPT-6).
- **Prompt 1:** “I’m a high school web design student rebuilding my portfolio for GitHub Pages. Create a distinctive, responsive portfolio using one graphic design style, with a consistent color palette, typography, navigation, About, Projects, JavaScript showcase, Contact, and footer.”
- **Prompt 2:** “Make the design feel really cool and immersive, not like a generic template. Use a modern neo-psychedelic interpretation with orbital shapes, layered gradients, expressive typography, and subtle motion while keeping it accessible and readable.”
- **Prompt 3:** “Showcase JavaScript arrays, index access and updates, `.length`, functions that receive arrays, and a second interactive example using arrays and random selection. Include explanations a student can understand.”
- **Prompt 4:** “Create six small live project demos with separate HTML, CSS, and JavaScript files, and link each demo to its source code.”
- **Prompt 5:** “Add a playable, responsive JavaScript Canvas game that fits the neo-psychedelic portfolio style. Include keyboard and touch controls, a score, collectible objects, hazards, lives, a timer, pause/restart, and a saved best score. Comment the code so a high-school student can explain the functions, arrays, objects, and game loop.”
- **Prompt 6:** “Polish the website with a scroll progress indicator, subtle reduced-motion-aware reveal effects, tactile project card hovers, and a consistent arcade interface.”

AI was used to help plan and generate starter design/code. Review the code, make your own edits, and be ready to explain how each interaction works. Do not claim that an earlier class assignment was created by you unless it actually was.

## Credits

- Graphic-design style reference: Looka, “Graphic Design Styles: A Visual Guide From Modern to Contemporary” — https://looka.com/blog/graphic-design-styles/.
- Fonts: **Syne** and **Space Grotesk**, served by Google Fonts — https://fonts.google.com/.
- Images and illustrations: Original SVG graphics created specifically for this portfolio with AI coding assistance; no stock photos are used.
- Code: Original starter HTML, CSS, and JavaScript created with ChatGPT assistance and intended for student review and customization.

## Publish with GitHub Pages

1. Create a GitHub repository named `portfolio-styled` (or another clear name).
2. Upload the contents of this folder to the **root** of the repository. Make sure `index.html` is at the root, not inside an extra nested folder.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose the `main` branch and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site. Copy the live URL shown in Settings → Pages.
6. Add the live URL to the repository's **About → Website** field and paste it into the “Live GitHub Pages site” line near the top of this README.
7. Test the home page, all six standalone demos, Orbital Run, project source links, navigation, and the contact links on desktop and mobile.

## Final checks before submission

- [ ] Add your name, school email, and GitHub profile in `js/config.js`.
- [ ] Add your name and live GitHub Pages URL to this README.
- [ ] Confirm all seven projects accurately represent work you can explain.
- [ ] Play Orbital Run with both keyboard and mobile touch controls; test pause, restart, win/lose states, and the saved best score.
- [ ] Test every project demo and source link after publishing.
- [ ] Check the mobile menu and responsive layout at phone, tablet, and laptop sizes.
- [ ] Run the HTML and CSS through the W3C validators.
- [ ] Open the browser console and resolve any errors.
- [ ] Confirm all images have descriptive alt text and all text is readable.
