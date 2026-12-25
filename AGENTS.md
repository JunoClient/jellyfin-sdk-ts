# Jellyfin TypeScript SDK

## API target

Target Jellyfin 12.4. Use the OpenAPI document served by the local Jellyfin instance as the reference for API contracts.

http://localhost:8096/api-docs/openapi.json

## Local models

Keep the SDK self-contained and remove its dependency on `@jellyfin/sdk`. Begin by extending `src/models` with custom TypeScript models. Replace package-sourced model and request types with local equivalents as the migration progresses.

Use Jellyfin terminology so users can find corresponding concepts in the API documentation. Small naming adjustments are welcome when they make a type clearer. Preserve the API's wire contract, including serialized field names and values, optionality, and nullability.

## API organization

Use the OpenAPI groups as a reference. The existing SDK may group related operations differently to make them easier to find and use. Keep that flexibility while retaining a clear correspondence with Jellyfin's API and terminology.

## First migration pass

Keep the existing endpoint coverage. Replace all types sourced from `@jellyfin/sdk`, including request parameters and nested model types. Remove the dependency after the migration.

The SDK is pre-release. Public type names and signatures may change where that improves the design. Introduce compatibility aliases only when necessary.

If the local OpenAPI document is unreachable, use the official stable OpenAPI document and check its reported version before assuming it matches the target.

https://api.jellyfin.org/openapi/jellyfin-openapi-stable.json

## Public model exports

Use explicit, domain-scoped model subpaths within the existing package, such as `/models/items`, `/models/playback`, and `/models/users`. Follow the SDK's API groupings when choosing the subpaths.

Explicitly export the request and response types consumers are expected to import directly. Keep nested schema types available through the declarations that reference them, and expose them by name only when consumers have a reason to import them directly. Replace the catch-all model barrel as part of this migration.

Wait for the user's configuration changes before implementing scoped exports.

## Formatting

Run `npm run format` after code changes. Prettier formats JSDoc and groups imports in this order: BaseApi, RequestBuilder, other imports, API imports, then model imports. Keep API and model imports in separate alphabetical groups.
