---
title: "Dimmer: A Brightness Slider for a Broken Backlight"
seo_title: "Dimmer: A Windows Tray App for a Broken Laptop Backlight"
slug: "dimmer-brightness-slider-broken-backlight"
status: "published"
draft_type: "field-note"
date: "2026-12-22"
updated_date: "2026-12-22"
release_date: "2026-12-22"
release_time: "06:20"
summary: "My Surface Book's brightness slider moved and the screen stayed bright. So I built a Windows tray dimmer that shades each display, follows Windows brightness, and survives a taskbar restart."
seo_description: "How Dimmer, an open-source Windows tray app, handles per-monitor brightness, software dimming, HDR SDR levels and tray recovery when a laptop backlight is broken."
eyebrow: "Desktop tooling field note"
accent: "#7454bc"
image: "/img/articles/dimmer-brightness-slider-broken-backlight/dark.png"
image_alt: "Dimmer's tray panel in dark mode, showing per-display brightness and Extra dim sliders."
image_credit: "Dimmer screenshot"
image_position: "center center"
audience:
  - "Windows power users"
  - "people with a failing laptop backlight"
  - "desktop app developers"
tags:
  - "Dimmer"
  - "Windows"
  - "Desktop apps"
  - "C++"
  - "HDR"
  - "Side projects"
credits:
  - "Ryan Spice"
related_posts:
  - "where-the-tokens-went.md"
references:
  - "Dimmer repository|https://github.com/ryanspice/dimmer"
  - "Dimmer releases|https://github.com/ryanspice/dimmer/releases"
  - "Dimmer Windows guide|https://github.com/ryanspice/dimmer/blob/main/native/README.md"
  - "Twinkle Tray|https://twinkletray.com/"
  - "Dimmer by Nelson Pires|https://www.nelsonpires.com/software/dimmer"
---

# Dimmer: A Brightness Slider for a Broken Backlight

I bought a Surface Book with a broken backlight. The Windows brightness slider moved. The screen stayed bright.

[Dimmer](https://github.com/ryanspice/dimmer) is the Windows tray app I built around that: per-display brightness through WMI or DDC/CI, a click-through **Extra dim** layer from 0 to 75%, HDR SDR levels, tint, presets, schedules and hotkeys. The [releases](https://github.com/ryanspice/dimmer/releases) carry the installer, the standalone executable and checksums. The binaries are unsigned.

![Dimmer's tray panel in dark mode, with per-display brightness and Extra dim controls.](/img/articles/dimmer-brightness-slider-broken-backlight/dark.png "Extra dim is the part that still works when the hardware backlight does not.")

**The Surface Book case.** *Extra dim follows Windows brightness* reads the panel through WMI every 1.5 seconds, then follows Windows notifications with a 15-second backup check. It applies 100 minus the reported percentage, capped at 75%, with a per-display offset editor. This is a workaround, not a repair: the reading is what the driver exposes, not a measurement of the panel.

**The part that matters in 1.1.1.** If the tray icon fails at startup or after a taskbar restart, Dimmer lifts the shade, keeps the levels and retries with a backoff, then every 30 seconds.

**What's checked.** Four native check modes cover panel and slider mapping, tray recovery at zero opacity, overlay order and focus, and a WMI backlight readback. They cannot prove touch, mixed DPI, docking, resume or real monitor response. [The Windows guide](https://github.com/ryanspice/dimmer/blob/main/native/README.md) lists the open work.

![Dimmer's slim mode, a compact popup with the same controls.](/img/articles/dimmer-brightness-slider-broken-backlight/slim.png "Slim mode keeps the popup small without dropping the per-display controls.")

I also wrote about [where my tokens went](/2026/12/22/where-the-tokens-went/) this month.
