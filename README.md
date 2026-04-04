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
- About page describing mission, scope, and portfolio role

## Local development

From `/Users/chichau/current_projects/database4/lungevo`:

```bash
npm install
npm test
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
