# appdev-extensions

The curated extension catalog Fluentas AppDev's marketplace fetches at runtime.

## How it is read

AppDev's renderer fetches `catalog.json` through the GitHub contents API
(`GET /repos/MicroHealthLLC/appdev-extensions/contents/catalog.json?ref=main`)
using the person's saved GitHub token, validates every entry, and merges the
result over its bundled catalog by `id`. A malformed entry is dropped and
reported — it never blanks the marketplace.

## Editing

- **Add an app**: append an entry to `extensions`. `id` is permanent (it is the
  merge key and the install key); everything else can change.
- **Update an app**: edit its `version`. That is the whole release process.
- **Schema changes**: bump `schemaVersion` and teach the app the new shape
  first — readers reject versions they do not know rather than half-parsing.

## Entry fields

| Field | Meaning |
|---|---|
| `id` | Permanent slug, lowercase kebab. The merge/install key. |
| `name`, `publisher`, `description`, `version` | What the marketplace shows. |
| `builtByAppDev` | Drives the "Built by AppDev" filter. |
| `categories` | Non-empty subset of `featured`, `coding`, `themes`. An entry with no known category renders nowhere. |
| `sourceRepo` | The upstream project (`owner/repo`), display/link only. |
| `iconUrl` | Icon image, or `null` for the app's fallback tile. |
| `downloadRepo` | Where the installable AppDev plugin release lives (`owner/repo`), `null` until one exists. NOT the upstream repo — upstream ships no AppDev plugin. |
| `sha256` | Pinned digest of the plugin archive `downloadRepo` releases, `null` until one exists. |
