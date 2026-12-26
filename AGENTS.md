# Project architecture
- Client-supplied destination content lives separately from the Sanity-generated snapshot and is merged by the destination content accessor, so content refreshes cannot erase programs not yet maintained in Studio.
- The live domain is hosted on Vercel, not Lovable, so `/__l5e/` asset addresses return 404 there: keep site pictures in `src/assets` (imported) or `public`, never as `.asset.json` pointers.
- Destination fields Sanity does not model (such as licenses) live in their own content file and are attached by the destination content accessor, so snapshot refreshes cannot drop them.
