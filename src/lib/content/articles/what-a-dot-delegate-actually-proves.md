---
title: "What a Dot Delegate Actually Proves"
seo_title: "Testing Dot Delegation: Astra Persistent, Route Checks, and Usage Limits"
summary: "Astra Persistent did the work. Two more routes passed dry runs. Here’s what each result says about the viral unlimited Astra claim."
seo_description: "An authored field note on three native Astra Persistent turns, two outside-model dry runs, and why a flat Codex meter doesn’t prove unlimited use."
image_alt: "Blue ribbon forming an infinity sign, crossed by a gold line marking a separate limit."
image_credit: "Original Signal Check illustration by Canopy Digital"
eyebrow: "AI workflow field note"
slug: "what-a-dot-delegate-actually-proves"
status: "published"
draft_type: "field-note"
date: "2026-12-15"
updated_date: "2026-12-17"
release_date: "2026-12-15"
sites:
  - "canopy"
release_time: "17:40"
image: "/img/articles/what-a-dot-delegate-actually-proves/limit-ribbon.webp"
image_position: "center center"
accent: "#b46523"
credits:
  - "Ryan Spice"
tags:
  - "GPT-6.3 Astra"
  - "ChatGPT"
  - "Agent delegation"
  - "Field notes"
references:
  - "OpenAI: ChatGPT and Codex shared usage|https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits"
  - "OpenAI: Get started with your dot|https://help.openai.com/en/articles/20001530-getting-started-with-your-dot"
  - "OpenAI: Introducing GPT-6.3 Astra|https://openai.com/index/introducing-gpt-6-3-astra/"
  - "The original Astra claim on X|https://x.com/tutuMochi/status/2132812530892583231"
further_reading:
  - "Signal Check: the original claim, Reddit reports and the evidence ledger|https://canopydigital.ca/signal-check/15-12-2026/ulimited-free-astra-6.3.html"
  - "Is GPT-6 Luna as smart as Sol? A benchmark check|/2026/09/23/gpt-6-luna-vs-sol-benchmarks/"
---

# What a Dot Delegate Actually Proves

**Updated Dec 17, 2026 — the zero test: admitted, then blocked at 0%.**

The good part of the viral “unlimited Astra” prompt is smaller than the headline, and I’m more likely to use it. I asked one native GPT‑6.3 Astra helper in Persistent mode to trace the claim, build the article, then stick around for a revision and an audit. That worked here. I can’t tell you how many times it would work or what it cost against Dot’s allowance.

The [Signal Check](https://canopydigital.ca/signal-check/15-12-2026/ulimited-free-astra-6.3.html) follows the original post, Reddit reports and OpenAI’s documentation. This is what I’d take from the experiment when setting up my next agent workflow.

**Updated December 17, 2026.** A Threads post that day described a different route: call your Dot by voice, ask it to run tasks through up to six GPT‑6.3 Astra Ultra subagents, and save that as a permanent rule. A reply said it had worked until earlier that day and was now patched, next to a screenshot of a daily Dot limit on Plus. We did not test the voice/Ultra route. We tested typed, computer-assisted Persistent tasks instead, and at 0% weekly left all five were blocked at execution. See “The zero test” below.

## One helper made the thing. One wrote down the requirements.

The first helper handled the research and the article. Keeping it on the next two turns meant the revision could start with the existing page instead of a new interpretation of my brief. It kept the tone of the headline, made a public-safe draft and pulled the layout into editable components. The second helper listed the requirements independently. It didn’t check the facts, test the page or sign off on the result. I know it used the default settings, not which model the default selected.

I’d keep the first role for revisions. I’d only add a second job if its result answers a question I actually have. Running two helpers is easy to count; independent verification is a different thing.

## A route check isn’t a model reply

I tried the same made-up input in dry runs for two optional outside-model routes. Both resolved to the intended model. Neither received an inference request. In one case I hadn’t verified the included subscription allowance. In the other, the [published model list](https://opencode.ai/docs/console/models/) could say “free” while the route I’d selected still required a credential.

That gives me a better test order: confirm the exact model and provider, confirm access and cost on that route, then send one small example with a known answer. Don’t hand over the whole repo to find out whether a slot in a picker works. If a route fails one of those checks, leave its completion blank.

## What I verified

On December 15, the same native GPT‑6.3 Astra Persistent helper completed the original article, the revision and the audit. The second helper used default settings and only listed requirements; I didn’t verify its model. No third helper ran.

**Did we use anything?** We sent no direct API requests for this article. The Xiaomi MiMo and DeepSeek routes via Fugu only ran local configuration checks, so neither sent inference or incurred a per-request charge. Earlier GLM or Codex sessions in T3 Code were separate experiments, and a grant of API credits is not a record of usage.

The native work can count against Dot’s own allowance. I couldn’t measure how much these tasks used. [OpenAI separates Dot’s own work from the shared ChatGPT and Codex allowance](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits) and [documents a daily Dot limit on Plus](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot). The shared meter isn’t a receipt for this job, whether it moves or stays put.

## The zero test (December 17)

After the December 15 note above, I ran parallel batches of typed Dot durable tasks (GPT‑6.3 Astra Persistent, Standard requested) and read Settings → Usage before and after. Batch 02 (six tasks, 111m 40s combined) coincided with 5% → 4% left. Batch 03 (six tasks, 76m 39s) coincided with 3% → 2%, after the meter had already fallen 4% → 3% before dispatch. Batch 04 (five tasks, 48m 11s) held at 2% across 20 readings. Those one-point moves are not per-task bills: the display is rounded, updates can post late, and other account activity uses the same meter. The behaviour also seemed to shift during the Dec 16–17 night, while batches were being prepared, which is exactly why before-and-after readings need timestamps and a quiet observer window.

For the last batch the meter read 0% left and 0 credits. Dot admitted all five tasks at 7:48:30–7:48:32 p.m. Toronto — first-party metadata confirmed Dot, GPT‑6.3 Astra, and Persistent — then every execution turn failed within about a second with a usage-limit error pointing to the same Dec 21 reset as Work/Codex. Admission proved the tasks were created. It did not prove they ran, and none produced work. Dot conversation itself still answered. That distinction is the practical takeaway: a created delegate is a route check, not a completed, unmetered job.

I’ll use a native helper for the occasional review where the context is already in Dot. I’ll test an outside delegate when I can say exactly what it adds and what would count as a pass. For computer-assisted durable tasks, I’ll assume they stop at the shared limit until a fresh zero test shows otherwise.

**Updated Dec 17, 2026 — the zero test: admitted, then blocked at 0%.**
