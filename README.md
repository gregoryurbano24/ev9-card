# EV9 Card

One Home Assistant card for a Kia EV: range, battery, charging, climate, locks and open doors. It needs no other card plugins.

**Version 0.2.0** puts a photo of your car in a studio scene. The lighting reacts to charging, climate, locks and time of day.

## Before you start

1. Home Assistant 2026.11 or newer
2. The [Kia Uvo / Hyundai Bluelink](https://github.com/Hyundai-Kia-Connect/kia_uvo) integration, signed in and showing your car

## Install

1. In Home Assistant, open **Settings**, then **Marketplace**, and choose **Add from link**.
2. Paste this repository's address, choose type **Dashboard**, and install **EV9 Card**.
3. Reload the page.
4. On a dashboard, choose **Edit**, **Add card**, then **EV9 Card**.

The card finds your car by itself.

## Settings (all optional)

| Setting | What it does |
|---|---|
| `device` | Picks the car, if you have more than one |
| `name` | Name shown on the card |
| `image` | Photo of your car. A PNG with a see-through background looks best |
| `light_effects` | Lights up the headlights and windows. Made for a 1024 x 454 front view facing left |
| `read_only` | Hides every control. Useful on a wall tablet kids can reach |

## Update

Home Assistant shows an update when a new release is published here. Read the notes, then choose **Update**. To go back, open the card in the Marketplace and pick an older version.

## Publish a new version

1. Replace `ev9-card.js` in this repository.
2. Create a GitHub **release** (a tag alone is not enough), such as `v0.2.0`.

## How it behaves

- Unlock needs a second tap within 5 seconds.
- Refresh wakes the car, so it can be used once every 5 minutes.
- Limit changes wait 1.5 seconds, so several taps send one command.
