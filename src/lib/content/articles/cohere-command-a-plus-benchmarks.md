---
title: "Canada Is Backing Cohere. Its Best Language Model Scores 6."
seo_title: "Cohere Command A+ vs Opus 5.6, GPT-6.3 Astra and Mistral 5"
slug: "cohere-command-a-plus-benchmarks"
status: "published"
draft_type: "field-note"
date: "2026-12-23"
updated_date: "2026-12-23"
release_date: "2026-12-23"
release_time: "12:00"
summary: "Command A+ scores 6 where Claude Opus 5.6 scores 65 and Mistral 5 Flash scores 37. Its age explains some of that gap, and its size explains none of it."
seo_description: "How Cohere's Command A+ and North Mini Code compare with Claude Opus 5.6, GPT-6.3 Astra, Mistral 5 and DeepSeek on the Artificial Analysis Intelligence Index v5.1, with prices, sizes and caveats."
eyebrow: "Model comparison"
accent: "#b4235a"
image: "/img/articles/cohere-command-a-plus-benchmarks/hero.svg"
image_alt: "Bars for 43 scored AI models from highest to lowest. Cohere's two models are the shortest, at 6 and 3."
image_credit: "Original chart from Artificial Analysis data"
image_position: "78% center"
audience:
  - "developers choosing a model"
  - "Canadian businesses weighing sovereign AI"
tags:
  - "Cohere"
  - "AI benchmarks"
  - "Claude Opus 5.6"
  - "GPT-6.3 Astra"
  - "Mistral"
  - "Canada"
credits:
  - "Ryan Spice"
related_posts:
  - "cohere-transcribe-keyboard-dictation"
  - "where-the-tokens-went"
references:
  - "Artificial Analysis: LLM leaderboard|https://artificialanalysis.ai/leaderboards/models"
  - "Artificial Analysis: Command A+|https://artificialanalysis.ai/models/command-a-plus"
  - "Artificial Analysis: Intelligence Index methodology|https://artificialanalysis.ai/methodology/intelligence-benchmarking"
  - "Cohere: Command A+ launch post|https://cohere.com/blog/command-a-plus"
  - "Cohere: model documentation|https://docs.cohere.com/docs/models"
  - "OpenRouter: Command A+ pricing|https://openrouter.ai/cohere/command-a-plus"
  - "Prime Minister of Canada: Cohere investment|https://www.pm.gc.ca/en/news/news-releases/2026/10/29/canada-announces-landmark-investment-cohere-scale-secure-sovereign-ai"
  - "BetaKit: Canada to invest up to $1.6 billion in Cohere|https://betakit.com/canada-to-invest-up-to-1-6-billion-in-ai-firm-cohere/"
  - "The Hub: the case against the investment|https://thehub.ca/2026/10/30/why-ottawas-cohere-ai-investment-is-a-major-red-flag/"
further_reading:
  - "The Good Cohere Model Is in My Keyboard|/2026/12/24/cohere-transcribe-keyboard-dictation/"
  - "Where My Tokens Went: Savant, Astra 6.3 and Helium|/2026/12/22/where-the-tokens-went/"
---

# Canada Is Backing Cohere. Its Best Language Model Scores 6.

Canadian Twitter has been going after Cohere. Some of it is about [$1.6 billion in public money](https://x.com/LeslynLewis/status/2115932184682914187), and some is [critics saying the CEO blocked them](https://x.com/TPCan_Official/status/2134811472802762996). Defenders say people are [rooting against their own](https://x.com/benlewandowski_/status/2135423530304950425). [One post](https://x.com/SaysSimulation/status/2134417427517816847) put Canada's top AI company at "about #50 globally." That part I can check, and it holds up.

On the [Artificial Analysis Intelligence Index](https://artificialanalysis.ai/leaderboards/models), Claude Opus 5.6 scores 65 and GPT-6.3 Astra scores 61. [Command A+](https://artificialanalysis.ai/models/command-a-plus), Cohere's top language model, scores **6**. Its coding model, [North Mini Code](https://artificialanalysis.ai/models/north-mini-code), scores **3**. Those are the two lowest results among the 43 models with a current score.

For the work I'd give a frontier model, Command A+ sucks.

## Where Cohere sits

| Model | Index | Price per 1M tokens, in / out | Released | Open weights |
| --- | ---: | ---: | --- | :---: |
| [Claude Opus 5.6](https://artificialanalysis.ai/models/claude-opus-5-6) | 65 | $4 / $20 | Dec 21 | No |
| [GPT-6.3 Astra](https://artificialanalysis.ai/models/gpt-6-3-astra) | 61 | $8 / $40 | Dec 11 | No |
| DeepSeek V4.1 Flash 1214 | 38 | $0.30 / $1.20 | Dec 14 | Yes |
| Mistral 5 Flash | 37 | $0.21 / $0.60 | Dec 17 | Yes |
| Mistral 5 Nano | 33 | $0.10 / $0.30 | Dec 17 | Yes |
| **Command A+** | **6** | [$0.30 / $1.50](https://openrouter.ai/cohere/command-a-plus) | May 20 | Yes |
| **North Mini Code** | **3** | [Free route](https://openrouter.ai/cohere/north-mini-code:free) | Jun 9 | Yes |

Opus and Astra were always going to win this. The Mistral rows are the embarrassing ones. Mistral is the closest thing Cohere has to a twin: a lab outside the US with open weights and a pitch to companies that want to run their own models. Mistral 5 Nano has less than half of Command A+'s parameters, costs about a third as much for input, and scores 33.

## Size is not the excuse

![Scatter chart of 20 open-weight models by total parameters and Intelligence Index score. Command A+ at 218 billion parameters scores 6 and North Mini Code at 30 billion scores 3, below every other model shown.](/img/articles/cohere-command-a-plus-benchmarks/size-vs-score.svg "Every open-weight model with a current score, at its best setting. Data from Artificial Analysis, checked December 23, 2026.")

Command A+ has 218 billion parameters, with 25 billion active at a time. Tencent's Hy4 Flash is almost exactly that size and scores 22. North Mini Code has 30 billion parameters with 3 billion active. Qwen4 35B A3B is built to nearly the same shape and scores 24.

The [current index](https://artificialanalysis.ai/methodology/intelligence-benchmarking) leans on long jobs: fix a real repository, finish a task in a terminal, run a physics analysis. Command A+ scored zero on FrontierCode, Terminal-Bench Science and FrontierPhysics. On Terminal-Bench 4.1 it managed 0.5%, against 73% for Opus 5.6.

## What's fair to Cohere

**Command A+ is old.** It came out in May, which makes it the oldest model with a current score. It's also still the newest Command model in [Cohere's documentation](https://docs.cohere.com/docs/models).

**The index got harder.** Cohere's [launch post](https://cohere.com/blog/command-a-plus) claims a 37 on this same index. The test suite has been rebuilt since then, so 37 and 6 are different scales, and the model didn't get worse.

**It knows when to stop talking.** On the index's knowledge test, Command A+ got 10% of the questions right. Of the ones it missed, though, it gave a flat wrong answer only 14% of the time. Opus 5.6 did that 31% of the time and GPT-6.3 Astra 64%.

**You can run it yourself.** It's Apache 2.0, and Cohere says a 4-bit version fits on two H100s. That matters to a bank or ministry that can't send data out. Mistral 5 Flash and DeepSeek V4.1 Flash can stay in your building too, and they score about six times higher.

## What the money buys

In October, Ottawa [committed up to $1.6 billion](https://www.pm.gc.ca/en/news/news-releases/2026/10/29/canada-announces-landmark-investment-cohere-scale-secure-sovereign-ai) in equity, paid in stages. BetaKit put the round at up to $7 billion and [the valuation at nearly $36 billion](https://betakit.com/canada-to-invest-up-to-1-6-billion-in-ai-firm-cohere/) Canadian. The stages depend on milestones, mainly jobs and revenue. Some critics argue the government [shouldn't be buying shares at all](https://thehub.ca/2026/10/30/why-ottawas-cohere-ai-investment-is-a-major-red-flag/).

My complaint is narrower. Cohere has promised at least 1,000 new technical jobs and $1.7 billion in Canadian computing by 2030, plus a Canadian headquarters, research partnerships and safety work. I couldn't find a promise that the models have to be good.

Nobody needs Cohere to beat Opus. Matching Mistral at 37 would change the conversation.

Cohere can build a great model. Its speech model is excellent, and [I put it in my keyboard](/2026/12/24/cohere-transcribe-keyboard-dictation/).

## What I verified

Scores, sizes, release dates and per-test results come from Artificial Analysis, Index v5.1, on December 23, 2026. I used each model's highest-scoring setting. Prices are the ones Artificial Analysis lists, except Cohere's: it shows Cohere's own API at $0, so I used OpenRouter. These are published results, not my own runs.
