// Facts about Vonar. Source: the Vonar repo (README.md, docs/releases/, CMakeLists.txt, presets/) and the release assets
// on GitHub. Re-check everything on a new release.
//
// ON RELEASE DAY of 1.1.0: fill in `sha256` and `sizeLabel` below from the published file, then change
// `version` to '1.1.0'. The download, the screenshots, the guide, the FAQ, the changelog and the news follow.

import presets from './vonar-presets.json';

const version: string = '1.0.0';
/** The version that is announced but cannot be downloaded yet. */
const coming = '1.1.0';

const files: Record<string, { sha256: string; sizeLabel: string }> = {
  // sha256sum of the release asset, downloaded on 2026-11-14; 4,551,918 bytes.
  '1.0.0': { sha256: 'e580c3dc3b25b4be998d9c526e5ed6636b3540e4d068ba92381f9d6532e30802', sizeLabel: '4.6 MB' },
  '1.1.0': { sha256: '', sizeLabel: '' },
};
if (!files[version]?.sha256) throw new Error(`Vonar ${version}: fill in the SHA-256 and the size of the published file`);

const repoUrl = 'https://github.com/itsXami/vonar';
const asset = (name: string) => ({ fileName: name, url: `${repoUrl}/releases/download/v${version}/${name}` });

export const vonar = {
  name: 'Vonar',
  version,
  coming: version === coming ? null : coming,
  /** The window, the preset list and the LFO changed in 1.1. */
  has11: version !== '1.0.0',
  repoUrl,
  licenseUrl: `${repoUrl}/blob/main/LICENSE`,
  contributingUrl: `${repoUrl}/blob/main/CONTRIBUTING.md`,
  issuesUrl: `${repoUrl}/issues`,
  releaseUrl: `${repoUrl}/releases/tag/v${version}`,
  installer: { ...asset(`Vonar-${version}-Setup.exe`), ...files[version] },
  zip: asset(`Vonar-${version}-Windows-x64.zip`),
  whatsNewPath: '/vonar/1-1/',
  guidePath: '/vonar/getting-started/',
  faqPath: '/vonar/faq/',
  changelogPath: '/vonar/changelog/',
  codeSigningPath: '/vonar/code-signing-policy/',
  platform: 'Windows 10/11',
  format: 'VST3',
  presetCount: presets.length,
  effectCount: 10,
  // Source/Params.h WarpModes: Sync, Bend, Squeeze, Mirror, Quantize, FM, RM (plus Off).
  warpModeCount: 7,
  macroCount: 4,
};

export type Preset = { name: string; category: string; mood: string };
export const vonarPresets: Preset[] = presets;
