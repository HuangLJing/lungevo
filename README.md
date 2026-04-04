# lungevo

`lungevo` is the evolution axis of the four-database lung single-cell program:

- `lungdev`: development
- `lungInf`: infection / inflammation
- `lungcancer`: cancer
- `lungevo`: evolution

## Mission

Lung Evolution Atlas is a comparative resource for studying conserved and divergent respiratory cell programs across vertebrate species.

This site is the **Homology-first MVP** for the evolution portal. The navigation, modules, and dataset framing are organized around species comparison, ortholog markers, and homolog assumptions rather than developmental time or disease categories.

## MVP routes

- `home`
- `species`
- `programs`
- `orthologs`
- `datasets`
- `about`

## Working scope

- Fish -> amphibian -> tortoise -> chicken -> human comparative backbone
- Homology map as the primary scientific interaction
- Conserved versus divergent respiratory program explorer
- Ortholog marker search
- Comparative dataset release table with provenance and homolog assumptions
- Cross-linked bundle navigation to `lungdev`, `lunginf`, and `lungcancer`
- Mobile-friendly header, route navigation, and footer shell
- About page describing mission, scope, and portfolio role

## Bundle and domains

- GitHub Pages target: `https://chichaumiao-openclaw.github.io/lungevo/`
- Custom domain: `https://lungevo.gznl.org/`
- Build output includes `dist/CNAME` with `lungevo.gznl.org`

## Local development

From `/Users/chichau/current_projects/database4/lungevo`:

```bash
npm install
npm test
cd singlecell-viewer
npm install
npm run build
cd ..
npm run build
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080/dist/
```

## Validation

```bash
npm test
npm run build
npm run verify:mvp
```
