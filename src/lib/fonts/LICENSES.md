# Bundled font licenses

The font files in this directory are governed by different licenses. This
file lists each group, its files, copyright and terms.

## SIL Open Font License, Version 1.1 (full text in `OFL.txt`)

These fonts may be bundled, embedded and redistributed with this package as
long as the copyright notices and license are kept intact.

### Datto D-DIN — `dDin`

- Files: `din/D-DIN.otf`, `din/D-DIN-Bold.otf`
- Copyright (c) 2017 Datto Inc. <https://datto.com/fonts/>
- Design: Charles Nix (Monotype), commissioned by Datto, Inc.
- License: SIL OFL 1.1

### DINish — `dinish`

- Files: `DINish-Regular.ttf`, `DINish-Bold.ttf` (v4.007)
- Copyright 2021 The DINish Project Authors
  (<https://github.com/playbeing/dinish>)
- License: SIL OFL 1.1

## GUST Font License (GFL)

### TeX Gyre Heros — `heros`, `herosCondensed`

- Files: `texgyreheros-regular.otf`, `texgyreheros-bold.otf` (standard
  width) and `texgyreheroscn-regular.otf`, `texgyreheroscn-bold.otf`
  (condensed cut, CSS family `TeX Gyre Heros Cn`) — all v2.609, from the
  CTAN `tex-gyre` collection
- Authors: Bogusław Jackowski and Janusz M. Nowacki; TeX Gyre extensions
  Copyright 2007–2025 B. Jackowski, J.M. Nowacki et al. (on behalf of
  TeX Users Groups). Vietnamese characters added by Han The Thanh.
- Design: a Helvetica clone (metrics-compatible with Helvetica/Nimbus Sans).
- License: GUST Font License — legally equivalent to the LaTeX Project
  Public License (LPPL). The work may be freely used and distributed under
  the GFL as long as the copyright notices are kept intact; see
  <https://www.gust.org.pl/projects/e-foundry/tex-gyre/heros> and the
  family's MANIFEST for the full license text.

## URW base-35 files (bundled as-is, no prop value)

- Files: `EuroStyle-Normal.ttf`, `eurostile.TTF`, `Nimbus-Mono-L-Regular.ttf`,
  `NimbusMono-Regular.otf`, `NimbusMono-Bold.otf`, `NimbusMono-Oblique.otf`,
  `NimbusMono-BoldOblique.otf`
- These are substitute faces from the URW base-35 PostScript core font set
  (URW++ Design und Publishing GmbH), predating this project's font work.
  The upstream distribution (<https://github.com/ArtifexSoftware/urw-base35-fonts>)
  licenses its font files under the GNU Affero General Public License
  Version 3 with a special exemption for embedding the fonts in PostScript
  or PDF documents (full text in `URW-LICENSE.txt`, copied from upstream).
- Nimbus Sans itself is deliberately NOT bundled (same AGPL terms): the
  `nimbusSans` `fontFamily` value only references a system-installed copy.
