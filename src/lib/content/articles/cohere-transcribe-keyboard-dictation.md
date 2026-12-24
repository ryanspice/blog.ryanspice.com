---
title: "The Good Cohere Model Is in My Keyboard"
seo_title: "Cohere Transcribe 2 Nano vs Whisper for Offline Android Dictation"
slug: "cohere-transcribe-keyboard-dictation"
status: "published"
draft_type: "field-note"
date: "2026-12-24"
updated_date: "2026-12-24"
release_date: "2026-12-24"
release_time: "12:05"
summary: "Dictation in my Android apps was bad until I tried Cohere Transcribe 2 Nano. It runs offline on the phone, and it was the only one of three models I wanted to keep."
seo_description: "Field notes on running Cohere Transcribe 2 Nano offline inside an Android keyboard, compared with Whisper Base and Whisper Large v3 Turbo on accuracy, noise, speed and the phrases it still misses."
eyebrow: "Build note"
accent: "#b4235a"
image: "/img/articles/cohere-transcribe-keyboard-dictation/hero.svg"
image_alt: "Illustration of a voice waveform above a flat, Windows Phone-style keyboard."
image_credit: "Original illustration"
image_position: "center center"
audience:
  - "Android developers"
  - "people building offline dictation"
tags:
  - "Cohere"
  - "Speech to text"
  - "Dictation"
  - "Android"
  - "Local AI"
  - "Whisper"
credits:
  - "Ryan Spice"
related_posts:
  - "cohere-command-a-plus-benchmarks"
  - "pocketmic-lan-v0-1-5-adaptive-opus-audio"
references:
  - "Cohere: Introducing Transcribe 2|https://cohere.com/blog/transcribe-2"
  - "Cohere Labs: Transcribe 2 Nano model card|https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano"
  - "transcribe.cpp: Cohere Transcribe 2 Nano files and results|https://huggingface.co/handy-computer/cohere-transcribe-2.0-nano-gguf"
  - "transcribe.cpp: Whisper Large v3 Turbo files and results|https://huggingface.co/handy-computer/whisper-large-v3-turbo-gguf"
  - "transcribe.cpp: Whisper Base files and results|https://huggingface.co/handy-computer/whisper-base-gguf"
  - "transcribe.cpp source|https://github.com/handy-computer/transcribe.cpp"
  - "Artificial Analysis: speech to text|https://artificialanalysis.ai/speech-to-text"
  - "TechCrunch: Cohere updates its transcription model|https://techcrunch.com/2026/12/07/cohere-updates-its-open-source-transcription-model-launches-a-nano-version/"
further_reading:
  - "Canada Is Backing Cohere. Its Best Language Model Scores 6.|/2026/12/23/cohere-command-a-plus-benchmarks/"
  - "PocketMic 0.1.5: Opus Audio, Smarter Buffering|/2026/09/23/pocketmic-lan-v0-1-5-adaptive-opus-audio/"
---

# The Good Cohere Model Is in My Keyboard

I'm building Android apps for MetroOS, my Windows Phone-style suite. One is a keyboard. Another is a chat app for talking to Dot, the AI assistant I use. I want to dictate into both, and the dictation has been bad.

The default voice option in T3 Code was bad for me too. What finally worked was [Cohere Transcribe 2 Nano](https://cohere.com/blog/transcribe-2), a small speech model from the same Canadian company whose language models I [just finished complaining about](/2026/12/23/cohere-command-a-plus-benchmarks/). It's in my keyboard now, and the results have been great.

## Three models, one phone

The keyboard can swap speech models, so I tried three on a OnePlus 9 Pro.

| Model | 8-bit file | One short phrase on the phone |
| --- | ---: | --- |
| Whisper Base | 85 MB | Wrong text, twice |
| Whisper Large v3 Turbo | 886 MB | Correct, seen after about 59 s |
| **Cohere Transcribe 2 Nano** | 528 MB | **Correct, seen after about 9 s** |

It was a rough test: one synthetic voice through a speaker, with the talking and pauses included in the time. It still ruled two of them out. Nobody waits a minute for a sentence.

[transcribe.cpp](https://github.com/handy-computer/transcribe.cpp), the project that converted these files, publishes proper numbers, and they point the same way.

![Bar charts for three speech models. English word error rate: Whisper Base 9.88%, Whisper Large v3 Turbo 4.38%, Cohere Transcribe 2 Nano 4.05%. French: 27.91%, 5.51% and 4.86%. CPU speed: 19.3, 1.4 and 18.9 times real time.](/img/articles/cohere-transcribe-keyboard-dictation/speed-and-errors.svg "The same 8-bit files I tested. Results from the transcribe.cpp model cards, checked December 23, 2026.")

With these two Whispers, you choose between quick and accurate. Nano is about as quick as the small Whisper and slightly more accurate than the big one.

French matters here because the keyboard supports Canadian French, and Whisper Base gets more than one French word in four wrong. I haven't tested French on the phone yet.

## Then I added noise

I also ran 17 short clips through the two accurate models on my PC. With clean audio, both got every clip right, so I added random noise, first as loud as the voice and then louder than it, and brought in the full-size Cohere model. Each score is out of 51: 17 clips, three rounds.

| Model | Loud noise | Louder noise | Time per clip |
| --- | ---: | ---: | ---: |
| Whisper Large v3 Turbo | 38 | 23 | 0.29 s |
| **Cohere Transcribe 2 Nano** | 40 | 31 | **0.07 s** |
| Cohere Transcribe 2, full size | **45** | **36** | 0.11 s |

A clip only counts if every word is right. The times are from my graphics card, and nearly all the voices were computer-generated.

Nano and Turbo are close until the noise gets bad. Then Nano pulls ahead, in about a quarter of the time. The full model beats both, but it's a 2.35 GB file. A compressed 1.4 GB version is an option in my next build, but I'm staying on Nano until I've tried it on the phone.

## How it works in the keyboard

- **It's offline.** The model runs on the phone, and the keyboard doesn't have internet permission.
- **You bring the model.** You download the file and pick it in settings, and the keyboard checks it's the right one before using it.
- **It works in ordinary text fields.** The chat app gets dictation through the keyboard, with no second copy of the model.
- **It never sends for you.** The text lands in the field and waits.

T3 Code offers the same model file, so the desktop can run what the phone runs.

## Where it still misses

**Very short phrases.** On the phone, "Blue river seven" worked in the first round, then failed all four times in the next. Nano gets that phrase right from a clean recording, so I checked my own code. The keyboard could hear a tap or bump as speech, then stop listening before I'd said anything. I've fixed that in the next build, but it isn't on my phone yet.

**Startup time.** My phone still reloads the model for every dictation. The next build keeps it ready for a minute, which cut repeat dictation roughly in half on my PC.

**No live preview and no custom words.** Cohere's [model card](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano) says Nano doesn't stream text as you talk and doesn't take a vocabulary list. You see the words when you're done, and it won't learn your product names.

## The leaderboard claim

Cohere says the full Transcribe 2 has the [lowest error rate of any open-weight model](https://cohere.com/blog/transcribe-2) on the Open ASR Leaderboard: 4.39% across seven English test sets, with Nano at 5.22%. I couldn't confirm that independently. When I checked [Artificial Analysis](https://artificialanalysis.ai/speech-to-text), the only Cohere model it had tested was the one from March.

I can tell you which one I left switched on.

## What I verified

I ran the phone tests on December 20, 2026, and the noise test on December 23, using the 8-bit version of each model. I checked the published numbers on December 23. I haven't measured battery use or long dictation. The test I still want is a real voice in a noisy room, on the phone.
