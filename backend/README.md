## Layer 1 Backend Stub

This folder is the future home of the Node.js API described in `JewelHaul_2Layer_Roadmap.docx`.

Layer 1 expectations:
- expose product, search, deals, and click-tracking routes
- keep API contracts stable for Layer 2
- allow the demo storefront to evolve toward a real service boundary

Recommended env vars for the eventual service:
- `DATABASE_URL`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `IP_SALT`
- `PORT`

Current status:
- route stubs added for `products` and `clicks`
- frontend still reads directly from Supabase for speed during the demo phase
- Layer 2 should move click logging and search behind this service
