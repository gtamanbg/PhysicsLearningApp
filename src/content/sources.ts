import type { Source } from './types';

/**
 * Source registry. On 2026-11-28 (after network access was approved) the
 * OpenStax catalogue API and book tables of contents were read: every cited
 * chapter and section number/title was confirmed, and licences were taken
 * from OpenStax's own catalogue. PhET simulation URLs were confirmed (HTTP
 * 200); the PhET licence could not be read (JavaScript-rendered page). mon.bg
 * refused automated requests (HTTP 403). НАПОО documents were downloaded and
 * read. No text, figures or exercises were copied from any source.
 */
const OSX_OK_UP3 = 'Verified 2026-11-29: licence from the OpenStax catalogue data; table of contents fetched from the OpenStax archive, and every cited chapter/section number and title matched it.';
const OSX_OK = 'Verified 2026-11-28: licence from the OpenStax catalogue API; every cited chapter/section number and title matched the book’s current table of contents.';

export const SOURCES: Source[] = [
  {
    id: 'osx-cp2e', title: 'College Physics 2e', author: 'Paul Peter Urone, Roger Hinrichs (senior contributing authors); OpenStax, Rice University', edition: '2nd edition (2022)',
    url: 'https://openstax.org/details/books/college-physics-2e', accessed: '2026-11-28', license: 'CC BY-NC-SA 4.0 (Creative Commons Attribution-NonCommercial-ShareAlike), per OpenStax’s catalogue; individual figures may carry other credits', verification: OSX_OK,
  },
  {
    id: 'osx-up1', title: 'University Physics Volume 1', author: 'Samuel J. Ling, Jeff Sanny, William Moebs (senior contributing authors); OpenStax', edition: '2016',
    url: 'https://openstax.org/details/books/university-physics-volume-1', accessed: '2026-11-28', license: 'CC BY-NC-SA 4.0, per OpenStax’s catalogue', verification: OSX_OK,
  },
  {
    id: 'osx-up2', title: 'University Physics Volume 2', author: 'Samuel J. Ling, Jeff Sanny, William Moebs (senior contributing authors); OpenStax', edition: '2016',
    url: 'https://openstax.org/details/books/university-physics-volume-2', accessed: '2026-11-28', license: 'CC BY-NC-SA 4.0, per OpenStax’s catalogue', verification: OSX_OK,
  },
  {
    id: 'osx-up3', title: 'University Physics Volume 3', author: 'Samuel J. Ling, Jeff Sanny, William Moebs (senior contributing authors); OpenStax', edition: '2016',
    url: 'https://openstax.org/details/books/university-physics-volume-3', accessed: '2026-11-29', license: 'CC BY-NC-SA 4.0, per OpenStax’s catalogue', verification: OSX_OK_UP3,
  },
  {
    id: 'osx-physics', title: 'Physics (high-school level)', author: 'OpenStax (authors as listed on the book page)', edition: '2020',
    url: 'https://openstax.org/details/books/physics', accessed: '2026-11-28', license: 'CC BY 4.0 (Creative Commons Attribution), per OpenStax’s catalogue', verification: OSX_OK,
  },
  {
    id: 'osx-prealg2e', title: 'Prealgebra 2e', author: 'Lynn Marecek, MaryAnne Anthony-Smith, Andrea Honeycutt Mathis; OpenStax', edition: '2nd edition (2020)',
    url: 'https://openstax.org/details/books/prealgebra-2e', accessed: '2026-11-28', license: 'CC BY-NC-SA 4.0, per OpenStax’s catalogue', verification: OSX_OK,
  },
  {
    id: 'osx-algtrig2e', title: 'Algebra and Trigonometry 2e', author: 'Jay Abramson (senior contributing author); OpenStax', edition: '2nd edition (2021)',
    url: 'https://openstax.org/details/books/algebra-and-trigonometry-2e', accessed: '2026-11-28', license: 'CC BY-NC-SA 4.0, per OpenStax’s catalogue', verification: OSX_OK,
  },
  {
    id: 'osx-calc1', title: 'Calculus Volume 1', author: 'Gilbert Strang, Edwin “Jed” Herman (senior contributing authors); OpenStax', edition: '2016',
    url: 'https://openstax.org/details/books/calculus-volume-1', accessed: '2026-11-28', license: 'CC BY-NC-SA 4.0, per OpenStax’s catalogue', verification: OSX_OK,
  },
  {
    id: 'bipm-si', title: 'The International System of Units (SI) — “SI Brochure”', author: 'Bureau International des Poids et Mesures (BIPM)', edition: '9th edition (2019)',
    url: 'https://www.bipm.org/en/publications/si-brochure', accessed: 'not accessed', license: 'Freely available publication of the BIPM; consult its reuse terms. Cited for definitions only.', verification: 'Not verified online (host not in the allowed list). Cited for standard SI definitions only.',
  },
  {
    id: 'phet', title: 'PhET Interactive Simulations', author: 'University of Colorado Boulder', url: 'https://phet.colorado.edu',
    accessed: '2026-11-28', license: 'NOT CONFIRMED. The licensing page is rendered by JavaScript and could not be read; the only licence links in the simulation page data were CC BY-NC 4.0 and GPL 2.0, next to third-party library credits. Treat as non-commercial at most. This app only LINKS to two simulations; nothing is embedded or copied.', verification: 'Simulation URLs for “Ohm’s Law” and “Circuit Construction Kit: DC” confirmed (HTTP 200) on 2026-11-28; licence unconfirmed.',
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
    id: 'iec-60617', title: 'IEC 60617: Graphical symbols for diagrams', author: 'International Electrotechnical Commission', url: 'https://webstore.iec.ch',
    accessed: 'not consulted (paid database standard)', license: 'Copyrighted — not reproduced; the app draws its own symbols in the common IEC style.', verification: 'Named only. Symbol shapes follow general European teaching practice and were not checked against the standard.',
  },
  {
    id: 'en-60445', title: 'EN 60445 (IEC 60445): Identification of equipment terminals, conductor terminations and conductors', author: 'CENELEC / IEC; adopted in Bulgaria as a БДС EN standard', url: 'https://webstore.iec.ch',
    accessed: 'not consulted (paid standard)', license: 'Copyrighted — not reproduced.', verification: 'Named only. The colours used (L brown/black/grey, N blue, PE green-and-yellow) are the widely published harmonised convention, not checked against the text.',
  },
  {
    id: 'iec-60529', title: 'IEC 60529: Degrees of protection provided by enclosures (IP Code)', author: 'International Electrotechnical Commission', url: 'https://webstore.iec.ch',
    accessed: 'not consulted (paid standard)', license: 'Copyrighted — not reproduced.', verification: 'Named only. The IP digit meanings used are the widely published summary; not checked against the standard text.',
  },
  {
    id: 'iec-61140', title: 'IEC 61140: Protection against electric shock — Common aspects for installation and equipment', author: 'International Electrotechnical Commission', url: 'https://webstore.iec.ch',
    accessed: 'not consulted (paid standard)', license: 'Copyrighted — not reproduced.', verification: 'Named only, as the origin of protection classes 0, I, II, III; descriptions are the widely published summary.',
  },
  {
    id: 'iec-61851-1', title: 'IEC 61851-1: Electric vehicle conductive charging system — General requirements', author: 'International Electrotechnical Commission', url: 'https://webstore.iec.ch',
    accessed: 'not consulted (paid standard)', license: 'Copyrighted — not reproduced.', verification: 'Named only, as the origin of the charging-mode names (Modes 1–4). No requirements quoted.',
  },
  {
    id: 'iec-60038', title: 'IEC 60038: IEC standard voltages', author: 'International Electrotechnical Commission', url: 'https://webstore.iec.ch',
    accessed: 'not consulted (paid standard)', license: 'Copyrighted — not reproduced.', verification: 'Named only, as the origin of the nominal 230/400 V low-voltage system, which is widely published. No tolerances or other values are quoted from it.',
  },
  {
    id: 'iec-60947-4-1', title: 'IEC 60947-4-1: Low-voltage switchgear and controlgear — Contactors and motor-starters', author: 'International Electrotechnical Commission', url: 'https://webstore.iec.ch',
    accessed: 'not consulted (paid standard)', license: 'Copyrighted — not reproduced.', verification: 'Named only, as the origin of contactor utilisation categories (e.g. AC-1, AC-3), whose names are widely published. No ratings or definitions are quoted from it.',
  },
  {
    id: 'iec-61010-1', title: 'IEC 61010-1: Safety requirements for electrical equipment for measurement, control and laboratory use', author: 'International Electrotechnical Commission', url: 'https://webstore.iec.ch',
    accessed: 'not consulted (paid standard)', license: 'Copyrighted — not reproduced.', verification: 'Named only, as the origin of measurement categories CAT II–IV. Category descriptions are the widely published summary.',
  },
  {
    id: 'iec-60479-1', title: 'IEC 60479-1 (IEC TS 60479-1): Effects of current on human beings and livestock', author: 'International Electrotechnical Commission', url: 'https://webstore.iec.ch',
    accessed: 'not consulted (paid standard)', license: 'Copyrighted.', verification: 'Mentioned only as the reference where body-impedance and current-effect data are defined. The app gives qualitative statements and deliberately avoids quoting threshold tables.',
  },
  {
    id: 'bg-mon', title: 'Учебни програми по физика и астрономия (Ministry of Education and Science, Bulgaria)', author: 'Министерство на образованието и науката (МОН)', url: 'https://www.mon.bg',
    accessed: 'attempted 2026-11-28: the site refused automated requests (HTTP 403)', license: 'Official publication.', verification: 'NOT INSPECTED (site refused automated access). Track A alignment therefore remains provisional.',
  },
  {
    id: 'bg-sppoo-2024', title: 'Списък на професиите за професионално образование и обучение (СППОО), approved by Order РД09-2230/09.08.2024; amended by Order РД09-30/08.01.2026', author: 'Министерство на образованието и науката; published by НАПОО', url: 'https://www.navet.government.bg/bg/spisak-na-profesiite-za-poo/',
    accessed: '2026-11-28', license: 'Official publication.', verification: 'Read 2026-11-28: profession 071302 „Електрически инсталации“ in field 0713 „Електротехника и енергетика“, qualification levels II and III (НКР/ЕКР 3 and 4); unchanged in the 2026 amendment. The former code 522010 „Електротехник“ belongs to the superseded list.',
  },
  {
    id: 'bg-dos-071302', title: 'Наредба № 82 от 3.12.2025 г. — държавен образователен стандарт за придобиване на квалификация по професията „Електрически инсталации“ (071302)', author: 'Министър на образованието и науката; ДВ бр. 105 от 6.12.2025 г.', url: 'https://www.navet.government.bg/bg/media/naredba-82-ot-3.12.2025-dos-elektricheski-instalaczii-dv-105-06.12.2025.pdf',
    accessed: '2026-11-28', license: 'Official legal text (normative acts are not subject to copyright in Bulgaria under the Copyright Act, art. 4).', verification: 'Downloaded and read 2026-11-28 (39 pages). Its 14 units and 49 learning outcomes are reproduced by title on the Syllabus mapping page, with this app’s own English glosses and coverage ratings.',
  },
  {
    id: 'bg-naredba3', title: 'Наредба № 3 за устройството на електрическите уредби и електропроводните линии (Bulgarian ordinance on electrical installations)', author: 'Republic of Bulgaria', url: 'https://lex.bg',
    accessed: 'not accessed', license: 'Official legal text.', verification: 'NOT INSPECTED. Named only as an example of the jurisdiction-specific rules your course will teach. No requirement from it is stated in this app.',
  },
];

export const SOURCE_MAP = new Map(SOURCES.map((s) => [s.id, s]));
