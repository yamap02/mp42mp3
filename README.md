# GAS TypeScript + Webpack Starter

This project demonstrates a professional Google Apps Script setup with:

- **TypeScript**: For type safety and modern JS features.
- **Webpack**: Bundles modules into a single `code.js` file to allow file-based modularity without namespace collisions using proper closures.
- **Jest**: Local testing environment with mocks for GAS services.
- **Clasp**: For command-line deployment.
- **ESLint**: Static analysis with TypeScript support and GAS globals.
- **Prettier**: Consistent code formatting.

## Project Structure

- `src/`: Source code.
  - `src/index.ts`: Global entry points (exposed to GAS).
  - `src/services/`: Logic classes (using Class-based modularity).
  - `src/domain/`: Type definitions.
- `tests/`: Local unit tests and mocks.
- `dist/`: Generated code to be pushed to GAS.

## Setup

1. `npm install`
2. Copy `.clasp.json.example` to `.clasp.json` and set your `scriptId`.
3. Login: `npx clasp login`

## Commands

| Command | Description |
|---|---|
| `npm run build` | Build with Webpack → `dist/code.js` |
| `npm run build:watch` | Build with file watching |
| `npm test` | Run Jest tests |
| `npm run test:watch` | Run tests with file watching |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check formatting |
| `npm run push` | Build & push to GAS |
| `npm run open` | Open GAS editor |
