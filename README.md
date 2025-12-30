# HackJNU 4.0 - Official Website

A minimalist, Matrix-inspired hackathon website built with React.

## Design Philosophy

- **Dark & Elegant**: Charcoal background with subtle green matrix code rain
- **Minimal Animations**: Smooth transitions, no flashy effects
- **Typography**: IBM Plex Mono for terminal aesthetics, Inter for readability
- **Red Pill / Blue Pill**: Key visual moment inspired by The Matrix
- **Hacker-core but Academic**: Futuristic yet grounded

## Features

- ✨ Animated matrix rain background (very subtle)
- 🎯 Interactive red/blue pill choice section
- ⏱️ Live countdown timer with terminal styling
- 📅 Complete event timeline
- 🎨 Clean, grid-based layout with generous spacing
- 📱 Fully responsive design
- 🖥️ Terminal-inspired UI elements

## Tech Stack

- React 18
- CSS3 (no external styling libraries)
- Custom Canvas animation for matrix rain
- IBM Plex Mono & Inter fonts

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── components/
│   ├── MatrixRain.js       # Background matrix code rain
│   ├── Hero.js             # Landing section with ASCII logo
│   ├── PillChoice.js       # Red pill vs blue pill
│   ├── Countdown.js        # Terminal-style countdown
│   ├── About.js            # Hackathon overview
│   ├── Timeline.js         # Event schedule
│   ├── Themes.js           # Hackathon themes
│   ├── Prizes.js           # Prize distribution
│   ├── Rules.js            # Rules & eligibility
│   ├── Organizers.js       # Team information
│   ├── Sponsors.js         # Sponsor showcase
│   ├── FAQ.js              # Frequently asked questions
│   ├── Contact.js          # Contact & venue info
│   └── Footer.js           # Footer with binary text
├── App.js                  # Main app component
├── App.css                 # Global styles
├── index.js                # Entry point
└── index.css               # Base CSS

```

## Color Palette

- Background: `#0d0d0d` (near-black)
- Charcoal: `#1a1a1a`
- Primary Text: `#e0e0e0`
- Secondary Text: `#a0a0a0`
- Muted Text: `#666666`
- Matrix Green: `rgba(0, 255, 65, 0.08)` with brighter variants
- Red Pill: `#8b1a1a`
- Blue Pill: `#1a3d5c`

## Customization

### Update Event Date
Edit the `targetDate` in [src/components/Countdown.js](src/components/Countdown.js):
```javascript
const targetDate = new Date('2026-01-30T09:00:00').getTime();
```

### Modify Matrix Rain Intensity
Adjust opacity in [src/components/MatrixRain.js](src/components/MatrixRain.js):
```javascript
ctx.fillStyle = 'rgba(0, 255, 65, 0.08)'; // Lower = more subtle
```

### Change Timeline Events
Edit the `events` array in [src/components/Timeline.js](src/components/Timeline.js)

## Build for Production

```bash
npm run build
```

Builds the app for production to the `build` folder.

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

© 2026 HackJNU 4.0 - School of Engineering, JNU

---

**"The Choice Is Yours"**
