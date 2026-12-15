# Advertising

The former advertising service is retired. Its routes, catalogs and fresh-install
tables are removed; existing deployments use the dated retirement migrations
described in [Database](database.md#advertising-service-retirement).

The Platform campaigns page, the TikTok Ads account tab in Platform Settings and
the retired TikTok Ads OAuth callback and verification routes are removed. The
platform has no campaign or ad-account surface, and no Ads settings may collect
credentials.

Public marketing measurement follows [Tracking](tracking.md). Pixel and Events
API delivery remain restricted to eligible published Linktree and form pages,
with owner-scoped configuration and registered actions. All new public actions
must use the shared page tracker.
