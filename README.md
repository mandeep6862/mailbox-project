# Mailbox

This project is generated using [Angular CLI] version 20.2.2.

## Getting Started (First-time setup)

1. **Prerequisites**
   - Node.js 18+ (recommend LTS)
   - npm 9+ or pnpm 8+
   - Angular CLI (optional):
     ```bash
     npm install -g @angular/cli
     ```

2. **Install dependencies**
   - From the project root:
     ```bash
     npm install
     ```

3. **Build the UI library (once or in watch mode)**
   - One-time build:
     ```bash
     npx ng build ui-library
     ```
   - Or keep it rebuilding during development (recommended, run in a separate terminal):
     ```bash
     npx ng build ui-library --watch
     ```

4. **Run the application**
   - In a second terminal, from the project root:
     ```bash
     npx ng serve
     ```
   - Open http://localhost:4200

5. **Troubleshooting**
   - If the app starts before the library finishes its first build, you may see build errors. Just wait for the library to finish and the app will reload, or restart `ng serve`.
   - If port 4200 is busy, CLI prompts to use another port; choose Yes.
   - If you change library public APIs, re-run or keep `--watch` enabled for the library.

## Development server

During development, run these two processes:

```bash
# Terminal A – library in watch mode
ng build ui-library --watch

# Terminal B – app dev server
ng serve
```

Open `http://localhost:4200/`. The application will automatically reload on source changes. The UI library watch will rebuild and trigger a live reload when its files change.

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.