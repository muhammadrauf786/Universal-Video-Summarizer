# Universal Video Summarizer: Caption Interception Sketch

A Manifest V3 Chrome extension sketch: it wraps the page fetch function to capture WebVTT or SRT caption files a video player downloads, then asks a model for a bulleted summary in the popup. The approach is promising. The trust layer and the fallback are not finished yet.

Write-up with honest limits: https://muhammadrauf.com/universal-video-summarizer-chrome-extension-captions/

## Honest scope first

This is an educational sketch, not a daily lecture summariser. Read this before installing it on a profile you care about.

- There is no OCR and no vision fallback. When no captions are found, one frame is drawn to a canvas, the image is discarded, and a fixed simulated sentence is sent to the model and summarised as if it were captured text, labelled Visual Frame Capture.
- The manifest declares no host permission for the model API origin, so the one network call the product depends on is set up to fail in a clean install.
- Only fetch is wrapped. XMLHttpRequest, track elements, HLS or DASH segmented captions, and blob or data addresses are missed. The .vtt and .srt test is a substring match, so false positives and false negatives are both easy. Embedded players in iframes are never seen, because the script runs in the top frame only.
- Captured text goes into one growing string with no reset on video change, navigation, or language switch. Duplicates and multiple tracks merge. WebVTT headers, cue numbers, and timestamps are kept, wasting the prompt budget.
- The DOM caption fallback reads the first matching element only, usually one on-screen line, and its selector can match an unrelated pressed toggle button.
- Only the first video element is checked for DRM media keys and summarised. There is no video picker.
- The content script matches all urls at document start and injects a fetch wrapper into every page. Captured captions are posted with a wildcard target, readable and forgeable by page scripts. activeTab and scripting permissions are requested and never used.
- Captions leave the browser for a third party model provider with no privacy notice or consent step. Only the first 15000 characters are sent, silently, so long videos become their opening minutes. No chapters or timestamp links.
- Your model key is stored in plain local storage and filled back into the popup. Saving an empty field still says Saved. The error message points to an options page that does not exist.
- The summary, method name, and errors are inserted as raw HTML. The newline replacement matches a literal backslash n, so bullets collapse. Older hardcoded model, high temperature, no timeout, retry, or cancel, response choice read without a shape check, message sender never verified.
- The icon file is 11 bytes of dummy text, not an image. No tests, no sidebar despite the plan, no history or copy button.

## What is in the code

- Content script: fetch wrapper injection, caption capture, first video and DRM check, DOM caption and frame fallbacks.
- Background service worker: key lookup, prompt assembly, model API fetch.
- Popup: key entry, summarize button, result rendering.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Universal-Video-Summarizer.git
cd Universal-Video-Summarizer
# Open the extensions page in Chrome, enable Developer mode,
# choose Load unpacked, select this folder, then add your key in the popup.
```

## Configuration

The popup stores one value, your model provider key, in local extension storage. Use a restricted key with a spending cap. Never commit a real key to this repository, and never paste one into an issue.

## Testing

No tests exist in this repository. Caption parsing, capture coverage, fallback behaviour, and rendering safety are all unverified by automation.

No browser, extension, video site, dependency, or model was run in the 27 December 2026 check. This README is based on a static trace of the committed source.

## Build order

1. Declare the API host permission, verify senders, check the response shape, add timeout, retry, and cancel.
2. Never summarise a placeholder. No captions means a plain no captions message.
3. Parse WebVTT and SRT properly, with tracks, timestamps, deduplication, and reset on video change.
4. Capture beyond fetch, add a video picker, run on demand in the active tab, drop unused permissions.
5. Key handling like a secret, stated data path before first send, track choice shown to the user.
6. Chunk long transcripts, chapters with time links, answer rendered as text, copy and history, real icon, parser tests.

## Disclaimer

Captions leave your browser when you summarize. Do not use this sketch on internal, confidential, or protected training videos until the privacy notice, honest empty state, and safe rendering above are in place. Protected DRM content is refused, and that refusal should stay.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Honest empty states and safe rendering come before wider capture.

## License

MIT, see [LICENSE](LICENSE).
