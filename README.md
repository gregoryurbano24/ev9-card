# EV9 Card

One Home Assistant card for a Kia EV: range, battery, charging, climate, locks and open doors. It needs no other card plugins.

**Version 0.17** brings the charging look to the car tile on the home page: a ring on the ground lit up to the battery level, light orbiting the car and running in through the cable, a moving battery bar, and live power and time left. It moves only while the car is charging and the tile is on screen.

**Version 0.16** makes the outside of the house far more lifelike, and draws it faster than before. New in the `exterior` part of the layout: `fences` (rail fence and picket gate), `shed`, `edging` (stone borders), `spouts`, `chairs`, `pots`, and `mulch` and `flag` paths. Every house also gets better brick and siding, paneled shutters and doors, blinds that glow when a room is lit, gutters, metal roof seams, window sills, soft shade under eaves and cars, and stronger sunlight.

**Version 0.15.1** works out day, dusk and night from your own device's clock, so the house is right even if the server's clock is not. A saved picture from another time of day is no longer shown.

**Version 0.15** moves the weather to the house: rain, snow and lightning fall over the home page and the outside 3D views while it is really happening, with wet concrete and a gray sky. The retro dash look now belongs to the EV9 page only, and the home page has a calmer look of its own.

**Version 0.14** opens the home page with a flight around the house, then shows it from different angles. The whole house, the driveway and the cars always fit the screen. The round button starts the flight again, and "Move the camera" in the card settings turns it off.

**Version 0.13.1** keeps you in the 3D house when you slide it with two fingers (the phone app reads that as "previous page").

**Version 0.13** is calmer and lighter. Nothing loops unless something is happening (charging, climate, driving, a command or talking). The house on the home page is now a picture that refreshes when lights, cars, weather or the sun change, and the 3D engine is only loaded when it is needed.

**Version 0.12** parks detailed cars on the driveway and shows charging: light running along the cable, a battery gauge on the ground around the car, and live power and time. It also reads the ChargePoint integration if you use it. Version 0.11 is lighter on phones and tablets: far fewer redraws, floors built only when opened, the 3D view put away in the background and rebuilt if the device takes its graphics memory back, and a Detail button. Version 0.10 gave the 3D house realistic trees, shrubs, clouds and a yard that change with the season, plus yard floodlights that light the trees in their real color, and the car speaks with a British voice by default. Version 0.9 added a retro digital dash: a sweeping scanner light, seven-segment numbers, a segmented battery bar and a Talk button that reads the car's status aloud. Black and red is the new default, any neon color works with it, and you can pick your own. The choice also colors the Home Hub and the 3D house. Version 0.8 added the Home Hub, a living home screen. Version 0.7 added neon lighting with a color picker. Version 0.6 added exterior lighting that comes on at sunset and off at sunrise, seasonal string lights, and a sky with stars and the real moon phase. Version 0.5 gave the 3D house card real shadows, detailed furniture, trim, doors and railings. Version 0.4 added the card. Version 0.3 added one-tap actions and a scene that follows the real weather, time of day and what your car is doing.

## One-tap actions

| Button | What it does |
|---|---|
| Get ready | Starts climate for 10, 20 or 30 minutes. Adds warm or cooled front seats, a warm steering wheel and defrost to suit the weather |
| Defrost | Front defrost plus rear window and mirrors |
| Lock up | Turns climate off if it is running, then locks |
| Find car | Shows the car's last location on a map |
| Daily 80% / Trip 100% | Sets the home charge limit |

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
| `neon` | Neon lighting: `auto` (color follows the car), `miami`, `ice`, `violet`, `toxic`, `ember`, `rainbow` or `off`. Adds a color picker and a light show button. Leave it out for the plain studio look |
| `weather` | Weather entity for the scene. Found automatically |
| `seat_comfort` | Set to `false` to leave the seats out of Get ready |
| `read_only` | Hides every control. Useful on a wall tablet kids can reach |

## 3D house card

The same download includes `custom:home-3d-card`, a live 3D model of a house. Lights glow in their real color and brightness. Tap a light to toggle it, or tap a room for brightness and color. The car shows in the garage when it is home.

The card holds no house of its own. The floor plan goes in the `house` setting on your own dashboard, so it stays inside Home Assistant. `Move lights` lets an admin drag lights to the right spot.

`home-3d.js` is built from `src/home-3d.src.js` and `src/furn.js` with three.js (MIT license):

`npx esbuild src/home-3d.src.js --bundle --minify --format=esm --legal-comments=inline --outfile=home-3d.js`

## Home Hub

`custom:home-hub-card` is a full-page home screen. It shows the time, weather, your 3D house, every room glowing in the real color of its lights, your car, and what is playing. Rooms and floors come from Home Assistant by themselves. Use it as the only card on a **Panel** view.

| Setting | What it does |
|---|---|
| `house_from` | Address of the dashboard that holds your 3D house card, such as `home-3d` |
| `house_path` | Page to open when the house is tapped |
| `car_path` | Page to open when the car is tapped |
| `car_image` | Photo of your car |

## Update

Home Assistant shows an update when a new release is published here. Read the notes, then choose **Update**. To go back, open the card in the Marketplace and pick an older version.

## Publish a new version

1. Replace `ev9-card.js` in this repository.
2. Create a GitHub **release** (a tag alone is not enough), such as `v0.2.0`.

## How it behaves

- Commands are sent one at a time.
- Unlock needs a second tap within 5 seconds.
- Refresh wakes the car, so it can be used once every 5 minutes.
- Limit changes wait 1.5 seconds, so several taps send one command.
