# Jellyfin TypeScript SDK

## API contracts

Target Jellyfin 12.4. Use the [official stable OpenAPI document](https://api.jellyfin.org/openapi/jellyfin-openapi-stable.json). Consult the corresponding Jellyfin server source when the spec is unclear, especially for serialization and field presence.

Use Jellyfin terminology for public classes and methods. Group operations by URL family by default, with exceptions for clear workflows such as authentication. Build API methods with `BaseApi` and `RequestBuilder`, and expose them through `JellyfinClient`.

Follow the existing `RequestBuilder` call order: `withMethod` for non-GET requests, `withEndpoint`, `withParameters`, `withHeaders`, `withBody`, `withKeepalive`, then `build`. Include only the steps the endpoint needs.

Add JSDoc to new public endpoint methods and update it when an existing endpoint contract changes. Follow the existing SDK style with a short summary, parameter descriptions, and the return value.

## Models

Keep models self-contained under `src/models`. Reuse canonical types across API classes, including `ItemsResponse<T>` for Jellyfin's standard paged results. Preserve wire field names and values. Make fields required when the server always sends them, optional when they can be omitted, and nullable when explicit JSON `null` is possible. Check request and response contracts separately where they differ.

Define string enums as `as const` objects with value types derived using `EnumValue<T>` from `Shared.ts`. Preserve the exact Jellyfin wire values.

Export public models through the package's configured entry points. Keep implementation-only types internal unless consumers need to import them directly.

## Development

Run `npm run format` and `npm test` after code changes. Keep API and model imports in separate alphabetical groups as enforced by Prettier.
