# Architecture rules
- The active SPA uses WordPress Oredy Class REST endpoints as its sole business-data source; legacy Firebase and Supabase screens are not mounted, preventing parallel account and progress stores.
- Keep WordPress access and refresh tokens in memory and rotate them through the plugin refresh endpoint; the plugin does not supply HttpOnly session cookies, so no persistent browser token storage is used.
- Define the academy auth context and consumer hook in a non-component module separate from the provider so live component updates cannot split provider/consumer context identity.
- All requests use the centralized API client and verified plugin routes; unsupported operations must show an explicit limitation rather than simulated success.
- Public pages and the student workspace share semantic color tokens and the same uploaded logo; teacher administration remains in WordPress.
- Derive the plugin API and teacher administration URLs from one WordPress configuration so changing installations cannot leave links on a different site.
- Mount academy public routes and nested student pages under one BrowserRouter and AcademyAuth; student content uses verified plugin endpoints, avoiding legacy stores.
