# Ten Miles Up and Who Else Can Hear

Two small browser games about a journey to a broadcast tower. Both take the upper road to the Garnet Crossing relay mast in Bellweather Basin, the setting of *The One Who Stayed*. They were built independently and turned out very differently.

Each game is one self-contained HTML file with no build step. Open either HTML file in a browser to play. Both work offline.

| | Ten Miles Up | Who Else Can Hear |
|---|---|---|
| **Play** | [`index.html`](index.html) | [`who-else-can-hear/index.html`](who-else-can-hear/index.html) |
| **Who's going** | Mara and whichever friends you bring | Travis, alone |
| **Tone** | Grim, epic trail expedition, played for laughs | Quiet, warm and uncanny |
| **Style** | Trail game with a retro terminal look | Choice-driven night walk |
| **Controls** | Number keys or click | Click, tap, or Tab and Enter |

## Ten Miles Up

Mara said no to the reunion. Channel 47 sent her a card saying it had saved her a seat. Set out from the Bellweather laundromat at 11:47 a.m. and get her to the mast before the reunion goes on air at 12:01 that night. It’s 10.2 miles. The only car is in pieces on Heather’s repair bench.

Choose who comes, spend the group’s cash at the Kwik Stop, and decide when a rest is worth half an hour. Friends who talk on a rest can give each other a reason to stay. A promise can follow the group even if someone takes a seat in the main building and waves the others on. Use the printed number keys, click, or tap. A day number replays the weather and the road for the same choices. Take as long as you like to read.

## Who Else Can Hear

At 2 a.m. Travis locks up the studio below the dam. There’s a tape on the shelf that he let run after Heather thought they were finished talking. When Devon starts at the library at nine, the Archive means to ask whose voices are on it. Heather is up the road repairing the fire station radio. Travis wants her to hear it from him.

You have seven hours, three quarters and ten miles to walk. A ride can get you there warm. A friend with a live radio can put your business on the crawl. You can listen before you speak, let a ride go, or give up time to do what you promised somebody on the way. [Read the guide to Who Else Can Hear](who-else-can-hear/README.md).

## Setting

Channel 47 went dark after the cable company sold in 1997 and signed back on at midnight last week. The in-town cable counter once had a small public-access studio behind it. The main building below the dam produced the news and fed four towns by cable. It also sent the same picture up to the Garnet Crossing mast for homes beyond the wire.

The games use the Serial 0001 setting books and the proposed sale and character updates. The rooftop-antenna notice, the little bakery beside the diner, and Sam and Nadia’s pie are adaptations of those proposals. [Setting reference library](https://github.com/tachyon-beep/mlgame-reference-library).

## Checking the games

The browser regression tests replay Heather and Travis’s promise, Emil’s errand and the bulletin at the fire station. They also open the expedition gallery with a damaged record. With Node.js, Playwright and its Chromium browser installed, run `node --test tests/routes.cjs`. Set `CHROMIUM_PATH` to use an existing Chromium installation. Playing either game requires only a browser.

## Licence

Both games are covered by the same terms.

- **Code** (part of the Machine Learning - Game Reference Library; the HTML structure, CSS and JavaScript game logic): MIT. See [LICENSE](LICENSE).
- **Setting and text** (Bellweather Basin, its towns and characters, Channel 47, and the games' prose): this is *The One Who Stayed*, one of the settings in the Machine Learning - Game Reference Library, released under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit the **Machine Learning - Game Reference Library** (*The One Who Stayed* setting) and link to the [original source](https://github.com/tachyon-beep/ml_card_game). See [LICENSING.md](LICENSING.md).

Ten Miles Up loads its fonts (VT323, IBM Plex Mono) from Google Fonts, and they keep their own licences. Who Else Can Hear uses system fonts only.
