import { vonar } from './vonar';
import { drumchief } from './drumchief';

export type News = { title: string; text: string; href: string; link: string; soon: boolean; date?: string };

/** Newest first. An entry without a date has not happened yet. */
export const news: News[] = [
  {
    title: drumchief.released ? 'Drumchief is out' : 'A second plugin: Drumchief',
    text: `A free drum synthesizer: eight pads, an 808 that plays like a bass, a step sequencer and ${drumchief.soundCount} sounds without a single sample.`,
    href: drumchief.path,
    link: 'Meet Drumchief',
    soon: !drumchief.released,
  },
  {
    title: vonar.coming ? 'Vonar 1.1 is on its way' : 'Vonar 1.1 is out',
    text: 'Draw your own LFO, drag it onto any knob, keep your favourite presets together, all in a new black window. A free update.',
    href: vonar.whatsNewPath,
    link: 'See what is new',
    soon: vonar.coming !== null,
  },
  {
    title: 'Vonar 1.0 is out',
    text: `The first release: a free wavetable synth with ${vonar.presetCount} presets and ${vonar.effectCount} effects.`,
    href: `${vonar.changelogPath}#v1.0.0`,
    link: 'Release notes',
    soon: false,
    date: '2026-11-13',
  },
];
