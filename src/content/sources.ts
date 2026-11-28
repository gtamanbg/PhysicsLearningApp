import type { Source } from './types';

/**
 * Source registry. IMPORTANT HONESTY NOTE: the build environment's network
 * policy blocked openstax.org, phet.colorado.edu, mon.bg and
 * navet.government.bg on 2026-11-28, so NONE of these pages could be opened
 * during this build. Titles, editions, chapter/section numbers and licences
 * below are recorded from the author's knowledge of the published editions and
 * are marked "not verified online". They must be checked (see
 * CONTENT_SOURCES.md) before being relied on. No text, figures or exercises
 * were copied from any source: all explanations and problems are original and
 * were written to be consistent with these standard references.
 */
const UNVERIFIED = 'Not verified online: host blocked by the build environment on 2026-11-28. Recorded from knowledge of the published edition; check section numbers before relying on them.';

export const SOURCES: Source[] = [
  {
    id: 'osx-cp2e', title: 'College Physics 2e', author: 'Paul Peter Urone, Roger Hinrichs (senior contributing authors); OpenStax, Rice University', edition: '2nd edition (2022)',
    url: 'https://openstax.org/details/books/college-physics-2e', accessed: 'not accessed (blocked)', license: 'CC BY 4.0 (textbook text; individual figures may carry other credits — check each asset before reuse)', verification: UNVERIFIED,
  },
  {
    id: 'osx-up1', title: 'University Physics Volume 1', author: 'Samuel J. Ling, Jeff Sanny, William Moebs (senior contributing authors); OpenStax', edition: '2016',
    url: 'https://openstax.org/details/books/university-physics-volume-1', accessed: 'not accessed (blocked)', license: 'CC BY 4.0', verification: UNVERIFIED,
  },
  {
    id: 'osx-up2', title: 'University Physics Volume 2', author: 'Samuel J. Ling, Jeff Sanny, William Moebs (senior contributing authors); OpenStax', edition: '2016',
    url: 'https://openstax.org/details/books/university-physics-volume-2', accessed: 'not accessed (blocked)', license: 'CC BY 4.0', verification: UNVERIFIED,
  },
  {
    id: 'osx-physics', title: 'Physics (high-school level)', author: 'OpenStax (authors as listed on the book page)', edition: '2020',
    url: 'https://openstax.org/details/books/physics', accessed: 'not accessed (blocked)', license: 'CC BY 4.0', verification: UNVERIFIED,
  },
  {
    id: 'osx-prealg2e', title: 'Prealgebra 2e', author: 'Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis; OpenStax', edition: '2nd edition (2020)',
    url: 'https://openstax.org/details/books/prealgebra-2e', accessed: 'not accessed (blocked)', license: 'CC BY 4.0', verification: UNVERIFIED,
  },
  {
    id: 'osx-algtrig2e', title: 'Algebra and Trigonometry 2e', author: 'Jay Abramson (senior contributing author); OpenStax', edition: '2nd edition (2021)',
    url: 'https://openstax.org/details/books/algebra-and-trigonometry-2e', accessed: 'not accessed (blocked)', license: 'CC BY 4.0', verification: UNVERIFIED,
  },
  {
    id: 'osx-calc1', title: 'Calculus Volume 1', author: 'Gilbert Strang, Edwin “Jed” Herman (senior contributing authors); OpenStax', edition: '2016',
    url: 'https://openstax.org/details/books/calculus-volume-1', accessed: 'not accessed (blocked)', license: 'CC BY-NC-SA 4.0 (note: non-commercial, share-alike — differs from the physics books)', verification: UNVERIFIED,
  },
  {
    id: 'bipm-si', title: 'The International System of Units (SI) — “SI Brochure”', author: 'Bureau International des Poids et Mesures (BIPM)', edition: '9th edition (2019)',
    url: 'https://www.bipm.org/en/publications/si-brochure', accessed: 'not accessed (blocked)', license: 'Freely available publication of the BIPM; consult its reuse terms. Cited for definitions only.', verification: UNVERIFIED,
  },
  {
    id: 'phet', title: 'PhET Interactive Simulations', author: 'University of Colorado Boulder', url: 'https://phet.colorado.edu',
    accessed: 'not accessed (blocked)', license: 'PhET states its HTML5 simulations are licensed CC BY 4.0 — this could not be re-checked here. This app only LINKS to PhET (it does not embed or copy simulations); the claude.ai Artifact frame does not allow embedding other sites anyway.', verification: UNVERIFIED,
  },
  {
    id: 'iec-60898-1', title: 'IEC 60898-1: Circuit-breakers for overcurrent protection for household and similar installations', author: 'International Electrotechnical Commission', url: 'https://webstore.iec.ch',
    accessed: 'not consulted (paid standard)', license: 'Copyrighted standard — not reproduced.', verification: 'The commonly published summary characteristics used here (type B instantaneous trip between 3 and 5 × In; conventional tripping current 1.45 × In) are general knowledge and were NOT checked against the standard text.',
  },
  {
    id: 'iec-61008-1', title: 'IEC 61008-1: Residual current operated circuit-breakers without integral overcurrent protection (RCCBs)', author: 'International Electrotechnical Commission', url: 'https://webstore.iec.ch',
    accessed: 'not consulted (paid standard)', license: 'Copyrighted standard — not reproduced.', verification: 'Commonly published characteristics (must operate at IΔn; must not operate below 0.5 IΔn; general-type maximum break times 300 ms at IΔn and 40 ms at 5 IΔn) are general knowledge, NOT checked against the standard text.',
  },
  {
    id: 'iec-60364', title: 'IEC 60364 series: Low-voltage electrical installations (incl. Part 4-41: protection against electric shock)', author: 'International Electrotechnical Commission', url: 'https://webstore.iec.ch',
    accessed: 'not consulted (paid standard)', license: 'Copyrighted standard — not reproduced.', verification: 'Referred to only for the general concepts “basic protection”, “fault protection”, “automatic disconnection of supply” and “additional protection by RCD”. National adoption in Bulgaria (БДС) and its exact requirements were NOT verified.',
  },
  {
    id: 'iec-60479-1', title: 'IEC 60479-1 (IEC TS 60479-1): Effects of current on human beings and livestock', author: 'International Electrotechnical Commission', url: 'https://webstore.iec.ch',
    accessed: 'not consulted (paid standard)', license: 'Copyrighted.', verification: 'Mentioned only as the reference where body-impedance and current-effect data are defined. The app gives qualitative statements and deliberately avoids quoting threshold tables.',
  },
  {
    id: 'bg-mon', title: 'Учебни програми по физика и астрономия (Ministry of Education and Science, Bulgaria)', author: 'Министерство на образованието и науката (МОН)', url: 'https://www.mon.bg',
    accessed: 'not accessed (blocked)', license: 'Official publication.', verification: 'NOT INSPECTED. Therefore no Bulgarian curriculum mapping is made; Track A is labelled “broadly high-school level, alignment provisional”.',
  },
  {
    id: 'bg-navet', title: 'State educational standards for vocational qualifications, professional field 522 “Electrical engineering and energy” (e.g. profession “Електротехник”)', author: 'Национална агенция за професионално образование и обучение (НАПОО)', url: 'https://www.navet.government.bg',
    accessed: 'not accessed (blocked)', license: 'Official publication.', verification: 'NOT INSPECTED. Track B is therefore preparatory and not matched to any qualification.',
  },
  {
    id: 'bg-naredba3', title: 'Наредба № 3 за устройството на електрическите уредби и електропроводните линии (Bulgarian ordinance on electrical installations)', author: 'Republic of Bulgaria', url: 'https://lex.bg',
    accessed: 'not accessed', license: 'Official legal text.', verification: 'NOT INSPECTED. Named only as an example of the jurisdiction-specific rules your course will teach. No requirement from it is stated in this app.',
  },
];

export const SOURCE_MAP = new Map(SOURCES.map((s) => [s.id, s]));
