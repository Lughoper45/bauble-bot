# Sheikha.ca Layer 1 Demo

This repository is now aligned to the two-layer roadmap:

- `Layer 1`: client demo MVP with seeded products, AI-ready schema, search, deals, click tracking, and an internal admin view
- `Layer 2`: production build with real affiliate adapters, automation, caching, and a backend API

## Current app

- storefront routes live in `src/`
- Supabase is the current demo data source
- backend and ingestion folders are scaffolded for the production handoff

## Layer 1 priorities

- polished storefront
- visible AI score and curated descriptions
- affiliate redirect tracking via `/go/:id`
- demo admin dashboard with click and earnings visibility
- schema compatible with the post-demo production build
