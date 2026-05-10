# LLM Benchmark Tracker

Real-time AI Model Performance Dashboard — track and compare benchmark scores across leading LLMs including Xiaomi MiMo, GPT-4o, Claude, Gemini, DeepSeek, and more.

![Dashboard Preview](https://img.shields.io/badge/Status-Live-brightgreen) ![Models](https://img.shields.io/badge/Models-10+-blue) ![Benchmarks](https://img.shields.io/badge/Benchmarks-8-purple)

## Features

- **Real-time Leaderboard** — Sortable rankings across MMLU, HumanEval, GSM8K, MATH, ARC, HellaSwag, MBPP, WinoGrande
- **Multi-Benchmark Radar** — Visual comparison of model strengths across all benchmarks
- **Performance Timeline** — Track how models improve over time (quarterly data)
- **Model Cards** — Quick stats for featured models with trend indicators
- **Dark Theme** — Modern, accessible UI with smooth animations
- **Responsive** — Works on desktop, tablet, and mobile
- **Filter & Sort** — By benchmark, category (open/closed source), chart/table view

## Tech Stack

- **Vite** — Fast build tool and dev server
- **Chart.js** — Interactive charts (bar, radar, line)
- **Vanilla JS** — No framework overhead, pure performance
- **CSS Custom Properties** — Themeable design system

## Models Tracked

| Model | Provider | Category | Parameters |
|-------|----------|----------|------------|
| MiMo V2.5 | Xiaomi | Open | 70B |
| GPT-4o | OpenAI | Closed | N/A |
| Claude Sonnet 4 | Anthropic | Closed | N/A |
| Gemini 2.5 Pro | Google | Closed | N/A |
| Llama 4 Maverick | Meta | Open | 400B MoE |
| Qwen3 235B | Alibaba | Open | 235B MoE |
| DeepSeek R1 | DeepSeek | Open | 671B MoE |
| Grok 3 | xAI | Closed | N/A |
| Mistral Large 2 | Mistral | Open | 123B |
| Yi Lightning | 01.AI | Closed | N/A |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
├── index.html          # Main HTML entry
├── src/
│   ├── main.js         # App logic, charts, interactions
│   ├── data.js         # Benchmark data & model scores
│   └── styles.css      # Full styling (dark theme)
├── package.json
└── vite.config.js
```

## Data Sources

Benchmark scores are compiled from:
- Official model papers and technical reports
- [Open LLM Leaderboard](https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard)
- [Chatbot Arena](https://chat.lmsys.org/)
- Provider documentation and announcements

## Why This Project?

Built to demonstrate active engagement with the AI/LLM ecosystem — tracking model performance, understanding benchmarks, and staying current with the rapidly evolving landscape of large language models. This project showcases:

1. **Deep AI ecosystem knowledge** — Understanding of models, benchmarks, and their significance
2. **Modern web development** — Clean architecture, responsive design, interactive visualizations
3. **Data-driven approach** — Structured data, meaningful comparisons, trend analysis
4. **AI-assisted development** — Built using AI coding tools (Hermes Agent) for rapid iteration

## License

MIT
