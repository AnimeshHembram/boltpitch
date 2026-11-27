# BoltPitch — PitchIQ

**PitchIQ** is an AI-powered startup pitch analyzer designed to help founders evaluate and improve their startup pitches before presenting them to investors.

The idea is simple: describe your startup, receive an evaluation across eight dimensions, understand your weaknesses, and discover opportunities to improve your pitch.

> **Status:** Early-stage prototype. Some features use illustrative data, and the AI integration is not yet production-ready.

## Core Workflow

1. Describe your startup problem and solution.
2. Select your target country and region.
3. Optionally upload a PDF or image.
4. Analyze your startup pitch.
5. Review your overall score and eight individual scores.
6. Explore feedback and improvement suggestions.

## Eight Evaluation Dimensions

| Dimension | Evaluation |
|---|---|
| Clarity | How clearly the pitch communicates the idea |
| Problem Fit | How well the solution addresses the problem |
| Market Size | Target market opportunity |
| Traction | Users, revenue, growth and validation |
| Team Strength | Team capabilities and execution |
| Business Model | Revenue model and business viability |
| Competitive Edge | Differentiation from competitors |
| Ask & Use | Funding requirements and use of funds |

## Features

| Feature | Status |
|---|---|
| 8-Dimension Scoring | Prototype |
| Written Feedback | Prototype |
| Fix Suggestions | Prototype |
| Live Streaming Analysis | On Hold |
| Competitor Intelligence | Illustrative data |
| Re-Pitch Mode | Illustrative comparison |
| Market Size Data | Static example data |
| Before / After Comparison | Illustrative comparison |

## Tech Stack

- HTML
- CSS
- JavaScript
- Anthropic API integration prototype
- Browser Local Storage
- Google Fonts

## Project Structure

```text
boltpitch/
└── CL/
    ├── index.html
    ├── auth07.html
    ├── loading.html
    ├── landing.html
    └── app-flow.js
```

## Run Locally

Start a local server from the repository root:

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000/CL/index.html
```

## Development Roadmap

- [ ] Build a secure backend for AI integration.
- [ ] Implement real authentication.
- [ ] Improve pitch document processing.
- [ ] Improve AI scoring and feedback.
- [ ] Integrate verified competitor intelligence.
- [ ] Integrate reliable market research data.
- [ ] Develop live presentation analysis.
- [ ] Implement genuine pitch revision and comparison.

## Important Notes

- Sample scores and feedback may be displayed when AI requests fail.
- AI integration currently uses a browser-side prototype and needs a secure backend before production.
- Authentication is currently a front-end demonstration, not real account verification.
- Market-size and competitor information are illustrative, not verified research.
- PitchIQ is not an investment-advisory service.

## Contributing

Suggestions, bug reports, and improvements are welcome through GitHub Issues.

---

**Built and explored by [Animesh Hembram](https://github.com/AnimeshHembram).**
