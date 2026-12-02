# My Portfolio

This is my personal portfolio site. I'm Ridwane, a Computer Science student at Penn State Harrisburg, and before I got into software I worked in warehouse robotics, so a lot of what I build comes from wanting to understand how systems actually run.

Live site: https://imridwane.github.io/Portfolio.github.io/

## What's on it

I put the projects I'm proudest of at the top:

- **JARVIS**: a voice assistant I started in high school and rebuilt in Python with the OpenAI SDK. [Repo](https://github.com/ImRidwane/JARVIS)
- **Dreamer's Garage**: a car showcase site with a scroll-triggered carousel and an auto-cycling featured section, all in vanilla JavaScript. [Live](https://imridwane.github.io/CarShow.github.io/)
- **Blackjack**: I took a Java Blackjack project from class and rebuilt it as a browser game. [Repo](https://github.com/ImRidwane/BlackJack.github.io)
- **Fieldwork**: a field logbook for materials used, near misses, and notes. Everything stays in your browser. [Repo](https://github.com/ImRidwane/Foreman-Log-CRM-System)
- **Star Wars Character Generator**: a React app that pulls a random character from a public API. [Live](https://imridwane.github.io/starwars-generator/)

Below the projects there's my work experience, education, skills, and how to reach me.

## How it's built

Plain HTML, CSS, and JavaScript. No frameworks, no build step. I wanted to keep it simple and show that I can build things without leaning on a library.

The look is inspired by a car dashboard, which fits since I'm a car guy. There's an animated gauge at the top, a progress bar across the page as you scroll, and the projects are laid out like spec sheets. The cards fade in as you scroll, and the Dreamer's Garage card cycles through car photos.

The projects, jobs, and skills are all stored as arrays at the top of `script.js`, so updating the site just means editing those.

## Files

```
index.html   page structure
style.css    colors, fonts, layout
script.js    my project and experience data, plus the animations
assets/      car photos for the Dreamer's Garage card
```

## Running it locally

Clone it and open `index.html`, or start a small server:

```bash
git clone https://github.com/ImRidwane/Portfolio.github.io.git
cd Portfolio.github.io
python -m http.server 8000
```

Then go to http://localhost:8000. The fonts load from Google Fonts, so you need to be online for those.

## Contact

- Email: ridwane670@gmail.com
- LinkedIn: https://www.linkedin.com/in/ridwane-abdoulbaki-7bb63b28a/
- GitHub: https://github.com/ImRidwane
