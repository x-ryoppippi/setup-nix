# Changelog

## [v0.0.12](https://github.com/x-ryoppippi/setup-nix/compare/v0.0.11...v0.0.12) - 2026-12-05

### Changes
- ci: run jobs on the largest Blacksmith runners by @ryoppippi in https://github.com/x-ryoppippi/setup-nix/pull/25

## [v0.0.11](https://github.com/x-ryoppippi/setup-nix/compare/v0.0.10...v0.0.11) - 2026-12-02

### Changes
- fix(hestia): stop Blacksmith jobs failing setup on the attestation API's anonymous rate limit by @ryoppippi in https://github.com/x-ryoppippi/setup-nix/pull/23

## [v0.0.10](https://github.com/x-ryoppippi/setup-nix/compare/v0.0.9...v0.0.10) - 2026-11-28

### Changes
- ci: make auto-merge wait for the whole CI matrix by @ryoppippi in https://github.com/x-ryoppippi/setup-nix/pull/20

## [v0.0.9](https://github.com/x-ryoppippi/setup-nix/compare/v0.0.8...v0.0.9) - 2026-11-27

### Changes
- fix(hestia): stop re-pushed paths depending on dead cache packs by @ryoppippi in https://github.com/x-ryoppippi/setup-nix/pull/18

## [v0.0.8](https://github.com/x-ryoppippi/setup-nix/compare/v0.0.7...v0.0.8) - 2026-11-27

### Changes
- fix(hestia): log which upload or merge loses cache locations by @ryoppippi in https://github.com/x-ryoppippi/setup-nix/pull/16

## [v0.0.7](https://github.com/x-ryoppippi/setup-nix/compare/v0.0.6...v0.0.7) - 2026-11-27

### Changes
- fix(hestia): stop committing packs the cache acknowledged but never served by @ryoppippi in https://github.com/x-ryoppippi/setup-nix/pull/12
- ci(tagpr): stop GitHub release 504s blocking the release tag by @ryoppippi in https://github.com/x-ryoppippi/setup-nix/pull/14

## [v0.0.7](https://github.com/x-ryoppippi/setup-nix/compare/v0.0.6...v0.0.7) - 2026-11-27

### Changes
- fix(hestia): stop committing packs the cache acknowledged but never served by @ryoppippi in https://github.com/x-ryoppippi/setup-nix/pull/12

## [v0.0.6](https://github.com/x-ryoppippi/setup-nix/compare/v0.0.5...v0.0.6) - 2026-11-27

### Changes
- fix(cache): stop non-default branches filling the cache quota with copies nothing reads by @ryoppippi in https://github.com/x-ryoppippi/setup-nix/pull/10

## [v0.0.5](https://github.com/x-ryoppippi/setup-nix/compare/v0.0.4...v0.0.5) - 2026-11-27

### Changes
- fix(hestia): stop concurrent jobs restoring dead cache entries and refetching the binary by @ryoppippi in https://github.com/x-ryoppippi/setup-nix/pull/8

## [v0.0.4](https://github.com/x-ryoppippi/setup-nix/compare/v0.0.3...v0.0.4) - 2026-11-27

### Changes
- perf(macos): cut Nix setup from 30 s to 4 s on macOS runners by @ryoppippi in https://github.com/x-ryoppippi/setup-nix/pull/6

## [v0.0.3](https://github.com/x-ryoppippi/setup-nix/compare/v0.0.2...v0.0.3) - 2026-11-27

### Changes
- fix(hestia): stop the cache trusting packs it cannot read by @ryoppippi in https://github.com/x-ryoppippi/setup-nix/pull/4

## [v0.0.2](https://github.com/x-ryoppippi/setup-nix/compare/v0.0.1...v0.0.2) - 2026-11-16

### Changes
- perf(macos): skip Time Machine exclusions during install by @ryoppippi in https://github.com/x-ryoppippi/setup-nix/pull/2

## [v0.0.1](https://github.com/x-ryoppippi/setup-nix/commits/v0.0.1) - 2026-11-15
