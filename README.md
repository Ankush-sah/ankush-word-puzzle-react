# Word Puzzle - React Project

A responsive five-letter guessing game built with React and Vite.

## Folder structure
```text
Week5/
├── public/
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.jsx
│   ├── GameBoard.jsx
│   ├── gameLogic.js
│   ├── index.css
│   ├── Keyboard.jsx
│   ├── main.jsx
│   ├── Row.jsx
│   └── Tile.jsx
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Run the project
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the localhost address shown in the terminal.

## Build
Run `npm run build`.

## Features
- Six rows and five tiles per row
- Physical and virtual keyboard
- A-Z input, Backspace, and Enter
- Correct, present, and absent feedback
- Keyboard color synchronization
- Win/loss dialog and restart button
- Duplicate-letter-aware evaluation

## Current limitation
The answer is selected from a small built-in list. Guesses are checked for length and letter input, but are not validated against a complete dictionary. Add your own screenshots, verified test results, GitHub URL, and walkthrough video before submission.
