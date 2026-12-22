---
title: "Where My Tokens Went: Savant, Astra 6.3 and Helium"
seo_title: "Savant vs Astra 6.3 vs Helium: Where My Tokens Went"
slug: "where-the-tokens-went"
status: "published"
draft_type: "field-note"
date: "2026-12-22"
updated_date: "2026-12-22"
release_date: "2026-12-22"
release_time: "06:20"
summary: "In December, input tokens dwarfed output, caching decided the cost, and the same measured token mix ranged from about $97 to $8,800 at published list prices."
seo_description: "A month of local usage ledgers across SubQ Savant, GPT-6.3 Astra and Gemini Helium: cached context dominated, output was a rounding error, and list-price estimates span two orders of magnitude."
eyebrow: "Model usage field note"
accent: "#5b4bb7"
image: "/img/articles/where-the-tokens-went/token-usage-log.svg"
image_alt: "Log-scale token totals for GPT-6.3 Astra and SubQ Savant, split into cached input, new input and generated tokens."
image_credit: "Original chart by Ryan Spice"
image_position: "center center"
audience:
  - "AI-assisted developers"
  - "model-routing practitioners"
  - "people tracking AI costs"
tags:
  - "SubQ Savant"
  - "GPT-6.3 Astra"
  - "Gemini Helium"
  - "Token usage"
  - "AI costs"
  - "Field notes"
credits:
  - "Ryan Spice"
related_posts:
  - "dimmer-brightness-slider-broken-backlight.md"
further_reading:
  - "Is GPT-6 Luna as smart as Sol?|/2026/09/23/gpt-6-luna-vs-sol-benchmarks/"
references:
  - "Subquadratic: Introducing SubQ Savant|https://subq.ai/introducing-subq-savant"
  - "Subquadratic: Pricing|https://subq.ai/pricing"
  - "OpenAI: Introducing GPT-6.3 Astra|https://openai.com/index/introducing-gpt-6-3-astra/"
  - "OpenAI: GPT-6.3 Astra model page|https://developers.openai.com/api/docs/models/gpt-6.3-astra"
  - "Google: Introducing Gemini Helium|https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
  - "Google: Gemini Helium model page|https://ai.google.dev/gemini-api/docs/models/gemini-helium"
---

# Where My Tokens Went: Savant, Astra 6.3 and Helium

I pulled December's local session ledgers for three models I used a lot: [SubQ Savant](https://subq.ai/introducing-subq-savant), [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) and [Gemini Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/). Input dwarfed output, caching decided the cost, and Helium left no local ledger I could read.

| Model | Runs | Input | Cached | Generated |
| --- | ---: | ---: | ---: | ---: |
| SubQ Savant | 4 | 11.0M | 7.0M | 155K |
| GPT-6.3 Astra | 222 | 8.01B | 7.92B | 18.7M |
| Gemini Helium | not recorded | — | — | — |

Astra: 18.7M output against 8.0B input, one token per 427, with just under 99% of input cached. Savant: 155K against 11.0M, 63% cached. Helium: no numbers, just a lot of search-shaped work.

## The same tokens at three prices

| Model | Input | Cached input | Output |
| --- | ---: | ---: | ---: |
| SubQ Savant | $0.10 | $0.01 | $0.50 |
| Gemini Helium | $1.50 | $0.075 | $7.50 |
| GPT-6.3 Astra | $8.00 | $0.40 | $40.00 |

![Estimated list cost of GPT-6.3 Astra's December token mix on four price sheets: about $97 on SubQ Savant, $860 on Gemini Helium, $4,586 on Astra short-context rates and $8,798 on Astra long-context rates.](/img/articles/where-the-tokens-went/same-tokens-cost.svg "Not a bill. Published per-million rates applied to measured tokens, before discounts, subscription allowances and taxes.")

Astra's measured mix lands at about $97 on Savant, $860 on Helium, $4,586 on Astra at short-context rates, or $8,798 if the long-context tier applied throughout. Arithmetic, not a bill: subscriptions, discounts and taxes are out. Savant is 50% off through December 27.

## What I keep

- **Context is the spend.** Stop resending things before you stop answering.
- **Caching is the lever on an expensive model.** Astra's cached input is 20 times cheaper than fresh input.

## What I measured

Token fields from local OpenCode and Codex ledgers, December 1–22, grouped by model ID. No prompts went into the totals. Astra is `gpt-6.3-astra` only; an older `gpt-6-astra` label is excluded. OpenAI counts cached tokens inside input, while Savant reports them separately. Prices checked December 22, 2026.

The other December build is [Dimmer](/2026/12/22/dimmer-brightness-slider-broken-backlight/), a Windows tray app for a laptop whose backlight gave up.
