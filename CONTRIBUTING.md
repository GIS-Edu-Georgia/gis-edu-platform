# Contributing

წვლილი მისასალმებელია: შეცდომის გასწორება, თარგმანი, რესურსი, კურსი. Contributions of all sizes are welcome.

1. For anything larger than a small fix, open an issue first.
2. Fork the repository and create a branch.
3. Make the change. Content changes only touch files in `src/data/` and `src/i18n/`.
4. Run `npm run build` and `npm run test:links`. Both must pass.
5. Open a pull request that says what changed and why.

## Rules

- **Both languages.** Every visible text exists in Georgian and English. The type check fails if one is missing.
- **No invented links.** Open each URL before adding it. A course without published material stays `planned`.
- **No invented contacts** or social accounts.
- **Accessibility.** Keep keyboard access, visible focus and sufficient contrast in both themes. Use the color variables in `src/styles/global.css`.
- **No uppercase transforms.** CSS `text-transform: uppercase` turns Georgian into Mtavruli, which many fonts cannot display.
- **Few dependencies.** Explain in the pull request why a new one is needed.

## Conduct

Be respectful and patient, especially with beginners. Discuss the work, not the person.
