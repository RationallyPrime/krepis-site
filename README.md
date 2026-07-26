# Krepis site

The public website for the Krepis operational-kernel family and Morphe.

Krepis separates back-office truth into six event-sourced kernels:

- **Zygos** — value and double-entry accounting
- **Taxis** — workforce time and labor evidence
- **Chreos** — commitments and obligations
- **Misthos** — gross-to-net payroll
- **Obolos** — money-movement instructions and settlement evidence
- **Apotheke** — inventory, lots, reservations, and physical truth

Morphe renders their typed evidence into calm, operator-first interfaces.

The website currently describes the kernel family’s planned Apache 2.0 release
posture without presenting the unreleased kernels as already licensed.

## Development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

The local site runs at <http://localhost:3000>.

## Checks

```bash
npm run build
npm test
npm run lint
```

## Hosting

The site uses the Sites-compatible vinext runtime. Deployment configuration is
declared in `.openai/hosting.json`; no credentials are stored in the repository.
