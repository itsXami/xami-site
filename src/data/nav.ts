import { vonar } from './vonar';
import { drumchief } from './drumchief';

/**
 * Three proposals for the tabs, until the user chooses one: PUBLIC_NAV=1|2|3 npm run build
 * 1: one tab per plugin, the home page stays Vonar's page. 2: a switch between the plugins and the tabs of the chosen one.
 * 3: tabs by purpose, the home page shows both plugins.
 */
export const layout: string = import.meta.env.PUBLIC_NAV ?? '1';
export const vonarPath = layout === '3' ? '/vonar/' : '/';

export type Tab = { label: string; href: string; soon?: boolean; current?: boolean };

const help = ['/help/', vonar.guidePath, vonar.faqPath, vonar.codeSigningPath];

export function navigation(path: string): { switcher: Tab[]; tabs: Tab[]; download: string | null } {
  const at = path.endsWith('/') ? path : `${path}/`;
  const drum = at.startsWith(drumchief.path);
  const soon = !drumchief.released;
  const download = !drum ? `${vonarPath}#download` : drumchief.released ? `${drumchief.path}#download` : null;
  const plugins: Tab[] = [
    { label: 'Vonar', href: vonarPath, current: at === vonarPath || [vonar.whatsNewPath, vonar.changelogPath].includes(at) },
    { label: 'Drumchief', href: drumchief.path, soon, current: drum },
  ];
  const news: Tab = { label: 'News', href: '/news/', current: at === '/news/' };
  const helpTab: Tab = { label: 'Help', href: '/help/', current: help.includes(at) };

  if (layout === '2') {
    const tabs: Tab[] = drum
      ? [
          { label: 'Overview', href: drumchief.path, current: true },
          { label: 'Inside', href: `${drumchief.path}#inside` },
          { label: 'Sounds', href: `${drumchief.path}#sounds` },
          { label: 'Questions', href: `${drumchief.path}#questions` },
        ]
      : [
          { label: 'Overview', href: '/', current: at === '/' },
          { label: 'Sounds', href: '/#sounds' },
          { label: 'New', href: vonar.whatsNewPath, current: at === vonar.whatsNewPath || at === vonar.changelogPath },
          { label: 'Install', href: vonar.guidePath, current: at === vonar.guidePath },
          { label: 'FAQ', href: vonar.faqPath, current: at === vonar.faqPath },
        ];
    return { switcher: plugins.map((p) => ({ ...p, current: p.label === (drum ? 'Drumchief' : 'Vonar') })), tabs, download };
  }
  if (layout === '3') {
    const tabs: Tab[] = [
      { label: 'Plugins', href: '/', current: at === '/' || plugins.some((p) => p.current) },
      { label: 'Sounds', href: '/sounds/', current: at === '/sounds/' },
      news,
      helpTab,
    ];
    return { switcher: [], tabs, download: at === '/' ? null : download };
  }
  return { switcher: [], tabs: [...plugins, news, helpTab], download };
}
