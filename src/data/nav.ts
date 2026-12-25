import { vonar } from './vonar';
import { drumchief } from './drumchief';

export type Tab = { label: string; href: string; soon?: boolean; current: boolean };

/** One tab per plugin, the home page is Vonar's page. A third plugin does not fit: see docs/PROGRESS.md for the plan. */
export function navigation(path: string): { tabs: Tab[]; download: string | null } {
  const at = path.endsWith('/') ? path : `${path}/`;
  const drum = at.startsWith(drumchief.path);
  return {
    tabs: [
      { label: 'Vonar', href: '/', current: ['/', vonar.whatsNewPath, vonar.changelogPath].includes(at) },
      { label: 'Drumchief', href: drumchief.path, soon: !drumchief.released, current: drum },
      { label: 'News', href: '/news/', current: at === '/news/' },
      { label: 'Help', href: '/help/', current: ['/help/', vonar.guidePath, vonar.faqPath, vonar.codeSigningPath].includes(at) },
    ],
    download: !drum ? '/#download' : drumchief.released ? `${drumchief.path}#download` : null,
  };
}
