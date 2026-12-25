// Facts about Drumchief. Source: the Drumchief repo (README.md, docs/releases/, resources/presets/).
//
// ON RELEASE DAY: fill in `sha256` and `sizeLabel` of the published installer, then set `released` to true. The page gets its
// download, and the "Soon" labels, the news, the help and the legal page follow. Until then nothing links to the repository, which is
// not public yet.

import library from './drumchief-library.json';

const released: boolean = false;
const version = '1.0.0';
const file = { sha256: '', sizeLabel: '' };
if (released && !file.sha256) throw new Error('Drumchief: fill in the SHA-256 and the size of the published file');

const repoUrl = 'https://github.com/itsXami/drumchief';

export const drumchief = {
  name: 'Drumchief',
  released,
  version,
  path: '/drumchief/',
  repoUrl,
  licenseUrl: `${repoUrl}/blob/main/LICENSE`,
  contributingUrl: `${repoUrl}/blob/main/CONTRIBUTING.md`,
  issuesUrl: `${repoUrl}/issues`,
  releaseUrl: `${repoUrl}/releases/tag/v${version}`,
  installer: {
    fileName: `Drumchief-${version}-Setup.exe`,
    url: `${repoUrl}/releases/download/v${version}/Drumchief-${version}-Setup.exe`,
    ...file,
  },
  platform: 'Windows 10/11',
  format: 'VST3',
  soundCount: library.sounds,
  kitCount: library.kits.length,
  beatCount: library.beats,
  styles: [...new Set(library.kits.map((k) => k.style))],
};
