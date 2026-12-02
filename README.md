# Ridwane Abdoulbaki — Portfolio
Personal portfolio site for Ridwane Abdoulbaki, a Computer Science student at Penn State Harrisburg (May 2028) with a background in warehouse robotics and automation. It showcases my projects, work experience, and skills.

**Live site:** https://imridwane.github.io/Portfolio.github.io/

## Featured projects
| Project | Stack | Link |
|---|---|---|
| JARVIS — AI voice assistant | Python, Speech Recognition, OpenAI API | [Repo](https://github.com/ImRidwane/JARVIS) |
| Dreamer's Garage — car showcase | Vanilla JavaScript, HTML, CSS | [Live](https://imridwane.github.io/CarShow.github.io/) |
| Blackjack | JavaScript, HTML, CSS | [Live](https://imridwane.github.io/BlackJack.github.io/) |
| Fieldwork — personal field logbook | JavaScript, browser storage, CSV export | [Repo](https://github.com/ImRidwane/Foreman-Log-CRM-System) |
| Star Wars Character Generator | React, REST API | [Live](https://imridwane.github.io/starwars-generator/) |

## Features
- Dashboard-inspired design: animated hero gauge, scroll-progress "redline" bar, and spec-sheet project cards
- Scroll-triggered reveal animations and an auto-cycling car slideshow
- Data-driven rendering: projects, experience, education, and skills are plain JavaScript arrays
- Responsive layout (CSS Grid and Flexbox) with a mobile navigation menu
- Respects `prefers-reduced-motion`
- No frameworks or build step

## Tech
HTML5, CSS3 (custom properties, Grid, Flexbox), and vanilla JavaScript. Fonts (Rajdhani, Inter, JetBrains Mono) load from Google Fonts.

## Project structure

```
.
├── index.html   # page structure and sections
├── style.css    # design tokens and styles
├── script.js    # project/experience data and rendering, animations
└── assets/      # car photos used in the Dreamer's Garage slideshow
```

## Run locally
No install needed. Clone the repo and open `index.html` in a browser, or serve it locally:

```bash
git clone https://github.com/ImRidwane/Portfolio.github.io.git
cd Portfolio.github.io
python -m http.server 8000
```

Then visit http://localhost:8000.

## Customize
Edit the data arrays at the top of `script.js` (`PROJECTS`, `EXPERIENCE`, `EDUCATION`, `STACK`). Colors and fonts are defined as CSS variables at the top of `style.css`.

## Deploy
Hosted with GitHub Pages: push to the default branch, then enable Pages under **Settings → Pages**.

## Contact
- Email: ridwane670@gmail.com
- LinkedIn: [ridwane-abdoulbaki](https://www.linkedin.com/in/ridwane-abdoulbaki-7bb63b28a/)
- GitHub: [@ImRidwane](https://github.com/ImRidwane)
