# Changelog

All notable changes to this package are documented in this file.

Historical releases were reconstructed from git history (GitHub repository) and npm publish dates.
Future releases will include detailed entries generated with Changesets.

## 1.6.0 - 2026-12-16

Release type: minor.
Commits found in range: 12.

### Added

1. add color conversion and parsing utils ([c25694c](https://github.com/imaginario27/air-ui/commit/c25694c7d1d6bde58ec80f7770fd5c06435ebad2))

### Fixed

1. reject out-of-range dates in `formatLocalizedDate` ([9f197f3](https://github.com/imaginario27/air-ui/commit/9f197f329762c2456824786186e65ba0fc169b83))
2. encode the address in `openEmailApp` ([61791e7](https://github.com/imaginario27/air-ui/commit/61791e7fff557f257638e04b872daee05b02614b))

### Changed

1. format color utils and their tests ([81f0e70](https://github.com/imaginario27/air-ui/commit/81f0e70df616e55bbd55f9810ea1dccf988cc9a1))
2. add specs for untested utils and composables ([11f9021](https://github.com/imaginario27/air-ui/commit/11f902124a5e152c3b2d8a9c80e210a1d8d69796))
3. render the Nuxt layers on the server ([5db7366](https://github.com/imaginario27/air-ui/commit/5db736654ead976220163a37ed14e86b9d4b74ff))

### Maintenance

1. bump @imaginario27/air-ui-utils to v1.6.0 ([e2d13e5](https://github.com/imaginario27/air-ui/commit/e2d13e57f95dc5867bee87a749eda7f0698c88b7))
2. add release workflow with npm provenance ([31ed26d](https://github.com/imaginario27/air-ui/commit/31ed26d3c73fccebb7869a2b50a3b487be21310b))
3. declare `nuxt`, `vue` and `vue-router` as peer dependencies ([71c7a9e](https://github.com/imaginario27/air-ui/commit/71c7a9e346cef403adfe5fc9977e76c36516b95a))
4. restrict published files and add `check:pack` verification ([06e89c1](https://github.com/imaginario27/air-ui/commit/06e89c1ff5fc4f8d5b1033d9faa22bfd059e44b6))

- Package: @imaginario27/air-ui-utils.

## 1.5.0 - 2026-10-20

Release type: minor.
Commits found in range: 2.

### Added

1. add validator and helper texts to `useUtilsConfig` ([fd5eca9](https://github.com/imaginario27/air-ui/commit/fd5eca903caff8f60a20425f62a2e8f9979354d1))

### Maintenance

1. update dependencies ([4e3010e](https://github.com/imaginario27/air-ui/commit/4e3010e3d05aca2ba29648d9aba98d825c7078ed))

- Package: @imaginario27/air-ui-utils.

## 1.4.2 - 2026-10-12

Release type: patch.
Commits found in range: 1.

### Changed

1. format codebase with prettier ([6516dfc](https://github.com/imaginario27/air-ui/commit/6516dfc831961c291b25a79be9ad219cf6284bb3))

- Package: @imaginario27/air-ui-utils.

## 1.4.1 - 2026-10-11

Release type: patch.
Commits found in range: 6.

### Added

1. highlight design system names in release history ([147171b](https://github.com/imaginario27/air-ui/commit/147171b4940605cade39e38921648198a12b5951))
2. describe empty releases by comparing published packages ([bbb024e](https://github.com/imaginario27/air-ui/commit/bbb024e6e8a44d90d30ac076c72c5539af763974))
3. add detailed release entries with card layout ([6116a14](https://github.com/imaginario27/air-ui/commit/6116a14b316c57c9b74181e8dc5afb627880d4d9))

### Fixed

1. improve release history for empty and wrapped entries ([a16f3ed](https://github.com/imaginario27/air-ui/commit/a16f3ed59234d169b8b65769036002ad72c998a2))
2. wait for npm registry before rebuilding release history ([9ab6c54](https://github.com/imaginario27/air-ui/commit/9ab6c54c3f95ba4265924d9c7fb67af0cc8551f3))

### Maintenance

1. convert function declarations to arrow functions ([fc4574b](https://github.com/imaginario27/air-ui/commit/fc4574bfdee6d0f93a6cd82c294bbe63b41c991b))

- Package: @imaginario27/air-ui-utils.

## 1.4.0 - 2026-10-10

Release type: minor.
Commits found in range: 1.

### Added

1. add `Image`, `Gallery` and `Lightbox` components ([72c5539](https://github.com/imaginario27/air-ui/commit/72c5539f13bced86e1f328e7796af03779893623))

- Package: @imaginario27/air-ui-utils.

## 1.3.0 - 2026-09-29

Release type: minor.
Commits found in range: 2.

### Added

1. add global config for form validation messages ([818afa5](https://github.com/imaginario27/air-ui/commit/818afa59e130b984fbe65e827f793a77283f8733))

### Maintenance

1. update dependencies across all workspaces ([cbfaa0c](https://github.com/imaginario27/air-ui/commit/cbfaa0c2a907c4950b93290d0653f3016a4295a5))

- Package: @imaginario27/air-ui-utils.

## 1.2.6 - 2026-09-17

Release type: patch.
Commits found in range: 1.

### Added

1. add toggle mode to `trimText` ([30f74d1](https://github.com/imaginario27/air-ui/commit/30f74d12281e070ca8fe78aacc6a59c3bf6c35d8))

- Package: @imaginario27/air-ui-utils.

## 1.2.5 - 2026-06-15

Release type: patch.
Commits found in range: 1.

### Maintenance

1. update dependencies ([99408c1](https://github.com/imaginario27/air-ui/commit/99408c195a7430a46217f7e48193d478ce049dc4))

- Package: @imaginario27/air-ui-utils.

## 1.2.4 - 2026-05-20

Release type: patch.
Commits found in range: 1.

### Maintenance

1. update package dependencies ([d67ff99](https://github.com/imaginario27/air-ui/commit/d67ff99611f508ab83f7c9deef4b7e7cc4b44a54))

- Package: @imaginario27/air-ui-utils.

## 1.2.3 - 2026-04-14

Release type: patch.
Commits found in range: 1.

### Fixed

1. remove duplicated imports ([a277959](https://github.com/imaginario27/air-ui/commit/a2779590034a360e1685193455e978391870a69f))

- Package: @imaginario27/air-ui-utils.

## 1.2.2 - 2026-04-07

Release type: patch.
Commits found in range: 1.

### Added

1. add `formatNumberWithThousands` number util ([1c66034](https://github.com/imaginario27/air-ui/commit/1c660343c4718947e43c5393af2dc079f0ed176a))

- Package: @imaginario27/air-ui-utils.

## 1.2.1 - 2026-03-21

Release type: patch.
Commits found in range: 3.

### Added

1. update package versions ([c5a01a1](https://github.com/imaginario27/air-ui/commit/c5a01a186b047bceca41d6cf50d1f9da4e1aa15e))
2. add new `TagsField` and `RulesField` components + component fixes ([c8c125e](https://github.com/imaginario27/air-ui/commit/c8c125eb110eedc16f29706778578514bc28eb4f))

### Maintenance

1. add release automatization and changelogs ([e63500c](https://github.com/imaginario27/air-ui/commit/e63500cacb06d97fc8be8de1016f20f8b6a85a0b))

- Package: @imaginario27/air-ui-utils.

## 1.2.0 - 2026-03-18

Release type: minor.
Commits found in range: 1.

### Changed

1. update dependencies and improve toggles ([a119bf4](https://github.com/imaginario27/air-ui/commit/a119bf4396147b8e24652682ada438744416c0b1))

- Package: @imaginario27/air-ui-utils.

## 1.1.1 - 2026-02-18

Release type: minor.
Commits found in range: 1.

### Added

1. Improves breadcrumbs, fixes tab styling issues and adds new functionalities to tabs an tables. ([6f35018](https://github.com/imaginario27/air-ui/commit/6f35018388a750e726ce95570c77d6b9c05deb8f))

- Package: @imaginario27/air-ui-utils.

## 1.0.14 - 2026-02-09

Release type: patch.
Commits found in range: 1.

### Added

1. add transitions to dropdowns and modals ([9c837a5](https://github.com/imaginario27/air-ui/commit/9c837a567265118b6607e9633632ed8e7a216fad))

- Package: @imaginario27/air-ui-utils.

## 1.0.13 - 2026-02-06

Release type: patch.
Commits found in range: 1.

### Added

1. adds missing utils docs pages and fixes general issues ([3f31a47](https://github.com/imaginario27/air-ui/commit/3f31a477d1bb1c04b2065b940093cfa59c6089ae))

- Package: @imaginario27/air-ui-utils.

## 1.0.12 - 2026-02-05

Release type: patch.
Commits found in range: 0.

### Changed

1. Added: useNavigation
2. Changed: strings
3. Removed: navigation

- Package: @imaginario27/air-ui-utils.

## 1.0.11 - 2026-02-04

Release type: patch.
Commits found in range: 1.

### Fixed

1. removes export depedencies and jsPDF + bumps package versions ([9139e12](https://github.com/imaginario27/air-ui/commit/9139e1221a00638c4cdb8021006c7276d2ccaed5))

- Package: @imaginario27/air-ui-utils.

## 1.0.10 - 2026-02-02

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: package.json
2. Removed: pdfExport

- Package: @imaginario27/air-ui-utils.

## 1.0.9 - 2026-02-02

Release type: patch.
Commits found in range: 1.

### Added

1. Add utils docs pages + Updates components props ([6f65f04](https://github.com/imaginario27/air-ui/commit/6f65f044b0ccc85dcc00f3ba6735232ce957a02b))

- Package: @imaginario27/air-ui-utils.

## 1.0.8 - 2026-01-31

Release type: patch.
Commits found in range: 7.

### Added

1. Replaces the Nuxt MDI icon module with Nuxt `Icon` module ([b3343f1](https://github.com/imaginario27/air-ui/commit/b3343f152ee8726f4312059428bec15097b64ce8))
2. improve getting started pages and UI components ([999f965](https://github.com/imaginario27/air-ui/commit/999f9654e821630af762593dc712d47a46913e35))

### Fixed

1. Fixes packages bump version ([7fe0732](https://github.com/imaginario27/air-ui/commit/7fe0732ec573c05b08c687f802c7c4e5c3a78c24))

### Changed

1. Bumps package version ([0eaefbc](https://github.com/imaginario27/air-ui/commit/0eaefbcbe5fe8cbcf3b6297a80873687a631258b))

### Maintenance

1. Fixes tests and add silence to vitest warnings ([6927422](https://github.com/imaginario27/air-ui/commit/6927422c9d1be5fc7619349569d5a79b70230a0a))
2. Updates dependencies to latest version ([425f4e9](https://github.com/imaginario27/air-ui/commit/425f4e966c4a3a64437259e845fcfcad9c0041f0))
3. Updates outdated dependencies to resolve audit conflicts ([3b783d7](https://github.com/imaginario27/air-ui/commit/3b783d7656e7f92dd5aa53c8bc1386ff0cb3f6e1))

- Package: @imaginario27/air-ui-utils.

## 1.0.7 - 2025-12-10

Release type: patch.
Commits found in range: 1.

### Maintenance

1. fix type check issues, update ESLint config, upgrade packages, and clean up utils ([26ef525](https://github.com/imaginario27/air-ui/commit/26ef52509856d9666e4d20725501ee55b73b3152))

- Package: @imaginario27/air-ui-utils.

## 1.0.6 - 2025-12-10

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: data, formValidation, package.json, pdfExport

- Package: @imaginario27/air-ui-utils.

## 1.0.5 - 2025-12-09

Release type: patch.
Commits found in range: 0.

### Changed

1. Republished without changes to the package contents.

- Package: @imaginario27/air-ui-utils.

## 1.0.4 - 2025-12-09

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: package.json

- Package: @imaginario27/air-ui-utils.

## 1.0.3 - 2025-12-09

Release type: patch.
Commits found in range: 1.

### Maintenance

1. Update packages version and README files ([aa56e89](https://github.com/imaginario27/air-ui/commit/aa56e898ecc65cca54f5eb552082706c0abcb001))

- Package: @imaginario27/air-ui-utils.

## 1.0.2 - 2025-12-07

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: README.md

- Package: @imaginario27/air-ui-utils.

## 1.0.1 - 2025-12-07

Release type: patch.
Commits found in range: 2.

### Changed

1. Init ([f153db6](https://github.com/imaginario27/air-ui/commit/f153db6d125daee38fd029ac4bcdb81190893024))

### Maintenance

1. update package metadata and Vitest config, add package READMEs ([9f62a32](https://github.com/imaginario27/air-ui/commit/9f62a32f9dc6c974830d817ce7bd3b20ce09f610))

- Package: @imaginario27/air-ui-utils.

## 1.0.0 - 2025-12-05

Release type: initial.
Commits found in range: 0.

### Changed

1. Initial public release.

- Package: @imaginario27/air-ui-utils.

