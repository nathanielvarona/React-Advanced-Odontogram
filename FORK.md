# Clinic fork — react-advanced-odontogram

Pinned upstream: **v2.9.0**, commit
`1d389c5b55c1336cde988ebac2f8b91169e7b9e1`
(<https://github.com/ZoliQua/React-Advanced-Odontogram>).

This is the clinic fork, published from the `clinic` branch and installed by the
app as `github:nathanielvarona/React-Advanced-Odontogram#clinic`. It keeps the
upstream MIT licence and third-party notices. Do not replace it with the npm
package; the npm package does not expose the dentition view.

## Changes from upstream

1. **Dentition view** — `src/state/dentition.ts` adds the view state and maps
   primary FDI 51–85 onto the engine's existing preset slots 11–45. It derives
   the slot list from the engine's quadrants/positions, not from a second tooth
   list.
2. **Primary preset and visible subset** — `src/odontogram.ts` exports
   `setDentitionView({ dentition, visibleTeeth })` and
   `applyDentitionVisibility()`. The primary view:
   - seeds unhidden preset slots with `toothSelection: "milktooth"` (the
     engine's existing deciduous artwork and 51–85 label remap),
   - never overwrites a charted selection,
   - hides slots outside the preset or the `visibleTeeth` subset instead of
     marking them missing.
3. **Hidden cells** — tiles, occlusal placeholders and label cells carry
   `data-tooth`, so `src/index.css` can hide them with
   `data-odontogram-hidden="true"`.
4. **Build** — version `2.9.0-clinic.1`, no source maps in the committed `dist`
   so GitHub installs receive a ready-to-use package. Rebuild with `npm install`
   then `npm run build:lib`; commit both `src` and `dist` together.

Public additions: `setDentitionView`, `applyDentitionVisibility`, and the
`Dentition` / `DentitionView` types.

5. **Per-instance runtime** — `src/state/instances.ts` keeps a runtime per
   `instanceId`: the status/plan charts, active chart mode, plan flags, dentition
   view and DOM roots are captured and restored when an instance becomes active.
   `OdontogramProvider` accepts `instanceId` (default `"default"`) and registers
   its root; `initOdontogram`, `destroyOdontogram`, `getStatusChart`,
   `importStatus`, `setDentitionView` and `applyDentitionVisibility` take an
   optional instance id. Omitted ids still target the default instance, so the
   single-chart API is unchanged.

   `$`/`$$` resolve against the active instance root instead of `document`, and
   the chart grid carries `data-odontogram-grid` so the second instance builds
   its own `#toothGrid` despite the shared upstream id. Init/rebuild work is
   serialized through one engine queue, and capture-phase listeners activate an
   instance before its controls run. Session/presentation settings (theme,
   language, numbering) remain shared; clinical chart state is isolated.

   `src/__tests__/multi-instance.test.tsx` mounts two providers and verifies
   headless imports and rendered charts keep separate tooth/version state.

## Remaining limitation

The two charts can mount together with isolated clinical state, but upstream's
control panel still emits document-global ids such as `#activeToothLabel` and
`#toothSelect`. Only the grid lookup is scoped by `data-odontogram-grid`; a
future pass should namespace or data-attribute the remaining controls before
presenting two fully interactive control panels side by side. One advanced
chart per page remains the clinic layout.
