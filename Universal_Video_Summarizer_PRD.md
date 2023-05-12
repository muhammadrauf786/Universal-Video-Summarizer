# Product Requirements Document (PRD)

**Project Title:** Universal Video Summarizer
**Category:** Chrome Extensions - AI Productivity
**Target Audience:** Video Consumers.

## 1. Executive Summary & Objective
Unlike Day 124 (which only works on YouTube), the "Universal Video Summarizer" attempts to summarize *any* HTML5 video on the web (Vimeo, news sites, internal company portals). It achieves this by intercepting the WebVTT (subtitle) files via the network tab or scraping on-screen captions, sending them to the LLM for summarization.

## 2. Core Features & Capabilities
- **Network Interception:** Uses the `chrome.webRequest` or `chrome.debugger` API to capture `.vtt` or `.srt` files as they are requested by the video player.
- **Fallback OCR:** If no captions exist, the extension can (optionally) capture a frame of the video every 5 seconds and send it to the Vision API to generate a visual summary.
- **Clean UI:** A sidebar that displays the final text summary.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, JavaScript (ES6+).
- **Paradigm:** Chrome Extension V3.
- **Dependencies:** None (Pure Vanilla JS, Chrome Extension API).

### 3.1 Required Directory Structure
```text
Universal_Video_Summarizer/
├── Universal_Video_Summarizer_PRD.md
├── README.md
├── manifest.json
├── background.js
├── popup.html
├── popup.js
├── .gitignore
├── LICENSE
├── assets/
│   └── icon.png
└── scripts/
    └── content.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Advanced Utility" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init Universal Video Summarizer`.
  - **Commit 2:** Message: `Add Network request interception for VTT files`.
  - **Commit 3:** Message: `Implement Vision API fallback and summary generation`.

## 5. Security & Edge Cases
- **DRM Content:** Videos on Netflix or Hulu use Widevine DRM. Network interception or frame capturing will fail (resulting in a black screen). The extension MUST detect DRM configurations and display a polite error message rather than crashing.
