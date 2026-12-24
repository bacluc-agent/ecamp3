---
name: api-platform
description: Use when changing the API Platform backend under /api, including resources, operations, providers, processors, filters, serialization, pagination, errors, GraphQL, Mercure, MCP, or API tests.
---

# API Platform

The eCamp API is under `/api` and uses the Symfony integration of API Platform. Determine the API Platform version from `/api/composer.json` and the installed package before choosing an API. Prefer the documentation for that version; do not rely on training data or copy examples from a different major or minor release.

## Before editing

Read the relevant official documentation first:

- [Documentation](https://api-platform.com/docs/)
- [Machine-readable documentation index](https://api-platform.com/docs/llms.txt)
- [Design and resources](https://api-platform.com/docs/core/design/)
- [Operations](https://api-platform.com/docs/core/operations/)
- [State providers](https://api-platform.com/docs/core/state-providers/)
- [State processors](https://api-platform.com/docs/core/state-processors/)
- [Filters](https://api-platform.com/docs/core/filters/)
- [Serialization](https://api-platform.com/docs/core/serialization/)
- [Pagination](https://api-platform.com/docs/core/pagination/)
- [Errors](https://api-platform.com/docs/core/errors/)
- [Testing](https://api-platform.com/docs/core/testing/)

Inspect nearby resources, DTOs, providers, processors, security rules, migrations, and tests before introducing a new pattern. Keep the public API design separate from persistence where the existing code does so. Use `#[ApiResource]` and operation metadata for the public contract, state providers for reads, and state processors for writes. Preserve eCamp's existing Symfony, Doctrine, validation, serialization, and authorization conventions.

## Implementation workflow

1. Confirm the installed API Platform and Symfony versions and read the matching official pages.
2. Design the resource representation and operations before wiring persistence.
3. Prefer existing eCamp abstractions and patterns over generic API Platform examples.
4. Add focused API tests for new or changed behavior, including authorization and validation where applicable.
5. Run the narrowest relevant checks from the repository instructions, then format and lint the affected code.

For Symfony-specific behavior, consult the [Symfony documentation](https://api-platform.com/docs/symfony/). For framework-independent concepts, use the [core documentation](https://api-platform.com/docs/core/). Treat generated OpenAPI or schema output as verification artifacts, not source files to edit.

## Source and maintenance

This concise guidance is adapted from the official [API Platform skillset](https://github.com/api-platform/skillset/tree/2caa4a90344a17c034b99acf7ab33009e2d9818d), revision `2caa4a90344a17c034b99acf7ab33009e2d9818d` on `main`, and checked against the [API Platform documentation](https://api-platform.com/docs/) and [core repository](https://github.com/api-platform/core). The skillset is maintained by the API Platform organization and has active repository history. At the time of this skill revision, eCamp3 targets API Platform 5.0.14; recheck the installed dependency version and matching documentation when updating this file.

The API Platform core repository is MIT-licensed. The skillset repository's GitHub license metadata is `NOASSERTION` and it does not publish a `LICENSE` file at the pinned revision, so this adapted guidance makes no claim that the skillset content itself is MIT-licensed. Attribution and source links are retained; review upstream licensing before copying substantial source text or examples.
