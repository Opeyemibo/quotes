# Random Quote Box

## Overview
**Random Quote Box** is a lightweight web component that displays an inspirational quote and author every time the user clicks the **New Quote** button. It is built with plain HTML, CSS, and JavaScript, making it easy to integrate into any static site or learning project.

## Features
- **Instant inspiration**: Fetches a random quote from a curated in-memory collection with each button press.
- **Author attribution**: Shows the name of the quote's author beneath the quote text.
- **Adaptive styling**: Applies a fresh background color on every quote refresh for a dynamic look.
- **Zero dependencies**: Uses only native browser APIs—no external libraries required.

## Getting Started
1. Open the project folder located at `todo/`.
2. Launch the component by opening `index.html` in your browser.
3. Click the **New Quote** button to cycle through random motivational quotes.

## Project Structure
- `index.html` — Markup for the quote box UI and button.
- `style.css` — Styles the container, typography, and button states.
- `script.js` — Stores the quote collection and handles random selection plus background updates.

## Customization
- **Add quotes**: Extend the `quotes` array in `script.js` with additional `{ text, author }` objects.
- **Tweak styling**: Adjust colors, spacing, or typography inside `style.css` to match your branding.
- **Control background palette**: Modify the `colors` array in `script.js` to fine-tune the random background hues.

## Browser Support
Tested in the latest versions of Chrome, Edge, and Firefox. Because it uses only modern standard APIs, it should work in any evergreen browser without additional polyfills.

## Future Enhancements
- **API integration**: Replace the static array with a live quote API for fresh content.
- **Copy to clipboard**: Add a button that copies the current quote for easy sharing.
- **Share buttons**: Enable direct sharing to social media platforms.