/**
 * General electrician syllabus: the units of learning outcomes (ЕРУ) of the
 * Bulgarian state educational standard for the profession 071302
 * „Електрически инсталации“ (Наредба № 82 от 3.12.2025 г., ДВ бр. 105 от
 * 6.12.2025 г.), downloaded from navet.government.bg on 2026-11-28.
 *
 * Bulgarian titles are quoted from the standard. English glosses and the
 * coverage classification are this app's own. Coverage describes ONLY how
 * far the app's physics teaching supports a learning outcome; most outcomes
 * also (or only) require practical training, regulations and assessment by a
 * licensed provider, which this app does not replace.
 */

export type Coverage = 'covered' | 'partial' | 'planned' | 'outside';

export interface SyllabusOutcome {
  code: string; // e.g. "РУ 3.1"
  bg: string;
  en: string;
  coverage: Coverage;
  links: string[];
  note: string;
}
export interface SyllabusUnit {
  eru: number;
  kind: 'обща' | 'отраслова' | 'специфична';
  levels: ('II' | 'III')[];
  bg: string;
  en: string;
  outcomes: SyllabusOutcome[];
}

export const DOS_071302 = {
  id: 'dos-071302-2025',
  title: 'General electrician syllabus — ДОС „Електрически инсталации“ (071302)',
  legal: 'Наредба № 82 от 3.12.2025 г. за придобиване на квалификация по професията „Електрически инсталации“, обн. ДВ бр. 105 от 6.12.2025 г.',
  url: 'https://www.navet.government.bg/bg/media/naredba-82-ot-3.12.2025-dos-elektricheski-instalaczii-dv-105-06.12.2025.pdf',
  facts: [
    'Profession code 071302 „Електрически инсталации“, professional field 0713 „Електротехника и енергетика“, in the List of professions approved by Order РД09-2230/09.08.2024 (still listed after the amending Order РД09-30/08.01.2026).',
    'Two qualification levels: II (НКР/ЕКР level 3) and III (НКР/ЕКР level 4). ЕРУ 1–11 form level II; level III adds ЕРУ 12–14.',
    'Entry for adults (16+): level II — completed first stage of upper-secondary education; level III — right to sit the state matriculation exams or completed secondary education (or level II in the same profession for continuing training).',
    'Curricula based on this standard apply to adult learners from 1 January 2026.',
    'The standard names the safety-qualification groups awarded under the Правилник за безопасност и здраве при работа по електрообзавеждането с напрежение до 1000 V (ДВ бр. 21/2005) and the corresponding rules for electrical installations of power plants and networks (ДВ бр. 34/2004).',
  ],
  units: [
    { eru: 1, kind: 'обща', levels: ['II', 'III'], bg: 'Здравословни и безопасни условия на труд (ЗБУТ) и опазване на околната среда', en: 'Occupational health and safety; environmental protection', outcomes: [
      { code: 'РУ 1.1', bg: 'Спазва хигиенните норми и здравословните и безопасни условия на труд на работното място', en: 'Observes hygiene and health-and-safety rules at the workplace', coverage: 'outside', links: [], note: 'Regulatory and practical; taught by the training provider.' },
      { code: 'РУ 1.2', bg: 'Осъществява превантивна дейност за опазване на околната среда', en: 'Carries out preventive environmental protection', coverage: 'outside', links: [], note: 'Not a physics topic.' },
    ] },
    { eru: 2, kind: 'обща', levels: ['II', 'III'], bg: 'Икономика и предприемачество', en: 'Economics and entrepreneurship', outcomes: [
      { code: 'РУ 2.1', bg: 'Познава основите на пазарната икономика', en: 'Knows the basics of the market economy', coverage: 'outside', links: [], note: 'Not a physics topic.' },
      { code: 'РУ 2.2', bg: 'Познава основите на предприемачеството', en: 'Knows the basics of entrepreneurship', coverage: 'outside', links: [], note: 'Not a physics topic.' },
    ] },
    { eru: 3, kind: 'отраслова', levels: ['II', 'III'], bg: 'Основи на електротехниката', en: 'Foundations of electrical engineering', outcomes: [
      { code: 'РУ 3.1', bg: 'Обяснява основни електрически величини и закони', en: 'Explains basic electrical quantities and laws (current, voltage, resistance, power, potential, emf; Ohm’s and Kirchhoff’s laws; DC vs AC; circuits with one or more loads)', coverage: 'covered', links: ['hs-electrical-quantities', 'el-ohms-law-power', 'el-conductors-insulators', 'el-series-parallel', 'el-kirchhoff', 'el-ac-rms', 'el-capacitance', 'el-impedance', 'el-power-factor'], note: 'The core of Track B, including two-source networks solved with Kirchhoff’s laws.' },
      { code: 'РУ 3.2', bg: 'Използва електротехнически символи и елементарни схеми', en: 'Uses electrotechnical symbols and simple circuit diagrams', coverage: 'covered', links: ['hs-electrical-quantities', 'el-series-parallel', 'el-circuit-diagrams'], note: 'Covered by the circuit-diagrams lesson: symbols, legends, reading connections, simple diagrams. Building real circuits from drawings is practical training.' },
      { code: 'РУ 3.3', bg: 'Използва основни електроизмервателни уреди', en: 'Uses basic electrical measuring instruments', coverage: 'partial', links: ['el-series-parallel', 'el-instruments'], note: 'Meter connection and readings are simulated, including wrong connections. Setting up and using real instruments is supervised practice.' },
      { code: 'РУ 3.4', bg: 'Разпознава опасностите, свързани с електричеството, и прилага основни мерки за безопасност', en: 'Recognises electrical hazards and applies basic safety measures', coverage: 'partial', links: ['el-protection', 'hs-electrical-quantities', 'el-earthing-systems'], note: 'The physics of hazards and protective measures is covered; personal protective equipment and safety procedures are practical and regulatory.' },
    ] },
    { eru: 4, kind: 'отраслова', levels: ['II', 'III'], bg: 'Основи на енергетиката', en: 'Foundations of power engineering', outcomes: [
      { code: 'РУ 4.1', bg: 'Обяснява значение и структура на енергийната система (ЕС)', en: 'Explains the importance and structure of the energy system (power-plant types)', coverage: 'partial', links: ['el-energy-system', 'hs-work-energy-power', 'el-power-efficiency'], note: 'Structure of the energy and power system, power-station types and their energy conversions are covered conceptually.' },
      { code: 'РУ 4.2', bg: 'Разграничава структурата и основните компоненти на електроенергийната система', en: 'Distinguishes the structure and components of the power system (generation, transmission, distribution; HV/MV/LV)', coverage: 'partial', links: ['el-energy-system', 'el-transformers', 'el-three-phase', 'el-earthing-systems'], note: 'Generation, transmission and distribution, HV/MV/LV levels, transformers, and single- and three-phase supply (230/400 V) are covered conceptually.' },
      { code: 'РУ 4.3', bg: 'Обяснява особеностите и приложенията на различни източници на електроенергия', en: 'Explains features and uses of different electricity sources', coverage: 'partial', links: ['el-energy-system', 'el-generators-motors'], note: 'Features and roles of thermal, nuclear, hydro, pumped-storage, wind and solar plants, and how generators work, are covered conceptually.' },
      { code: 'РУ 4.4', bg: 'Познава видовете консуматори и товарови графици', en: 'Knows types of loads and load profiles', coverage: 'partial', links: ['el-load-estimation', 'el-power-efficiency', 'el-power-factor'], note: 'Types of loads (resistive, motor, electronic, lighting), daily load profiles, peak, load factor and coincidence, and reactive power and power factor of motor loads are covered.' },
      { code: 'РУ 4.5', bg: 'Разпознава принципите и въздействието на енергийния преход върху електроенергийната система', en: 'Recognises the principles and impact of the energy transition', coverage: 'partial', links: ['el-energy-system', 'el-ev-storage-res'], note: 'Principles and system impacts of the energy transition (variable renewables, storage, prosumers, two-way flows), and EV charging, batteries and PV at installation level, are covered.' },
      { code: 'РУ 4.6', bg: 'Разграничава елементи на цифровизацията и умните мрежи', en: 'Distinguishes elements of digitalisation and smart grids', coverage: 'partial', links: ['el-energy-system'], note: 'Smart meters, smart grids and digitalisation are covered conceptually only.' },
    ] },
    { eru: 5, kind: 'отраслова', levels: ['II', 'III'], bg: 'Използване на техническа документация', en: 'Using technical documentation', outcomes: [
      { code: 'РУ 5.1', bg: 'Разчита технически чертежи и монтажни схеми', en: 'Reads technical drawings and installation diagrams', coverage: 'partial', links: ['el-circuit-diagrams'], note: 'Reading schematics and single-line diagrams is covered; reading full installation drawings is practised with real project documentation.' },
      { code: 'РУ 5.2', bg: 'Използва техническа и справочна документация', en: 'Uses technical and reference documentation', coverage: 'partial', links: ['el-nameplates'], note: 'Reading rating plates, protection classes, IP codes and protective-device markings is covered; catalogues, norms and project documentation are practical.' },
      { code: 'РУ 5.3', bg: 'Попълва работни карти и основна документация, свързана с технологични дейности', en: 'Completes work cards and basic process documentation', coverage: 'outside', links: [], note: 'Practical and administrative.' },
      { code: 'РУ 5.4', bg: 'Използва стандарти и обозначения съгласно нормативната база', en: 'Uses standards and designations per the regulations', coverage: 'outside', links: ['el-regulations-bg'], note: 'Jurisdiction-dependent; reserved for verified documents.' },
    ] },
    { eru: 6, kind: 'отраслова', levels: ['II', 'III'], bg: 'Технологичен процес при монтаж', en: 'Installation work processes', outcomes: [
      { code: 'РУ 6.1', bg: 'Подбира и използва инструменти и материали за монтажни дейности', en: 'Selects and uses tools and materials', coverage: 'outside', links: [], note: 'Practical training.' },
      { code: 'РУ 6.2', bg: 'Извършва подготовка на компоненти за монтаж', en: 'Prepares components for installation', coverage: 'outside', links: [], note: 'Practical training.' },
      { code: 'РУ 6.3', bg: 'Спазва технологичната последователност при изграждане на уредби и инсталации', en: 'Follows the correct sequence when building installations', coverage: 'outside', links: [], note: 'Practical training.' },
      { code: 'РУ 6.4', bg: 'Извършва основни операции по металообработване и заваряване', en: 'Performs basic metalwork and welding', coverage: 'outside', links: [], note: 'Practical training.' },
      { code: 'РУ 6.5', bg: 'Прилага мерки за безопасност при монтаж', en: 'Applies safety measures during installation', coverage: 'outside', links: [], note: 'Practical and regulatory.' },
    ] },
    { eru: 7, kind: 'отраслова', levels: ['II', 'III'], bg: 'Безопасност и здраве при работа в електротехниката и енергетиката', en: 'Health and safety in electrical engineering and power', outcomes: [
      { code: 'РУ 7.1', bg: 'Разпознава рисковете, свързани с работата под напрежение', en: 'Recognises the risks of live work', coverage: 'partial', links: ['el-protection'], note: 'The physics of shock and fault currents is covered; working procedures are regulatory and supervised.' },
      { code: 'РУ 7.2', bg: 'Прилага инструкции за работа в съответствие със ЗБУТ', en: 'Applies work instructions per health-and-safety rules', coverage: 'outside', links: [], note: 'Regulatory and practical.' },
      { code: 'РУ 7.3', bg: 'Използва лични предпазни средства и заземителни устройства', en: 'Uses personal protective equipment and earthing devices', coverage: 'outside', links: ['el-protection'], note: 'Practical; the app explains only why earthing matters.' },
      { code: 'РУ 7.4', bg: 'Спазва правила за първа помощ при електротравми', en: 'Follows first-aid rules for electrical injuries', coverage: 'outside', links: [], note: 'Requires certified first-aid training.' },
    ] },
    { eru: 8, kind: 'специфична', levels: ['II', 'III'], bg: 'Монтаж и окабеляване на електрически инсталации', en: 'Installation and wiring of electrical installations', outcomes: [
      { code: 'РУ 8.1', bg: 'Полага кабелни линии и изгражда кабелни трасета по проект', en: 'Lays cables and builds cable routes per design', coverage: 'outside', links: [], note: 'Practical training.' },
      { code: 'РУ 8.2', bg: 'Инсталира електрически табла, ключове, контакти и осветителни тела', en: 'Installs distribution boards, switches, sockets and luminaires', coverage: 'outside', links: ['el-series-parallel', 'el-protection'], note: 'Practical. Background physics: parallel connection of loads, protective devices.' },
      { code: 'РУ 8.3', bg: 'Извършва окабеляване на електрически вериги по предварителни указания', en: 'Wires circuits according to instructions', coverage: 'outside', links: ['el-series-parallel'], note: 'Practical.' },
    ] },
    { eru: 9, kind: 'специфична', levels: ['II', 'III'], bg: 'Техническа поддръжка и откриване на повреди', en: 'Maintenance and fault finding', outcomes: [
      { code: 'РУ 9.1', bg: 'Проверява електрическата изправност чрез измерване на напрежение и съпротивление', en: 'Checks soundness by measuring voltage and resistance', coverage: 'partial', links: ['el-series-parallel', 'el-instruments', 'el-fault-finding', 'el-single-phase'], note: 'What the readings mean for open and short faults is simulated; real measurements are supervised.' },
      { code: 'РУ 9.2', bg: 'Локализира и подменя повредени елементи на инсталацията', en: 'Locates and replaces faulty elements', coverage: 'partial', links: ['el-fault-finding', 'el-series-parallel'], note: 'Locating faults by reasoning from readings is covered on a simulated board; replacing elements is practical work.' },
      { code: 'РУ 9.3', bg: 'Използва електроинструменти и измервателна техника съгласно указания', en: 'Uses power tools and measuring equipment as instructed', coverage: 'outside', links: ['el-instruments'], note: 'Practical.' },
    ] },
    { eru: 10, kind: 'специфична', levels: ['II', 'III'], bg: 'Работа по чертежи и схеми', en: 'Working from drawings and diagrams', outcomes: [
      { code: 'РУ 10.1', bg: 'Интерпретира прости електрически схеми и планове на инсталации', en: 'Interprets simple circuit diagrams and installation plans', coverage: 'partial', links: ['el-series-parallel', 'el-circuit-diagrams'], note: 'Simple circuit diagrams and the purpose of installation plans are covered; working from real plans is practical.' },
      { code: 'РУ 10.2', bg: 'Разпознава основни символи и обозначения в електротехнически чертежи', en: 'Recognises basic symbols and designations', coverage: 'covered', links: ['hs-electrical-quantities', 'el-circuit-diagrams'], note: 'Covered: common IEC symbols, conductor designations and colours, single-line marks.' },
      { code: 'РУ 10.3', bg: 'Следва проектна документация при изпълнение на монтажни дейности', en: 'Follows design documentation during installation', coverage: 'outside', links: [], note: 'Practical.' },
      { code: 'РУ 10.4', bg: 'Използва чужд език за интерпретация и прилагане на проектна и монтажна документация', en: 'Uses a foreign language to interpret technical documentation', coverage: 'partial', links: [], note: 'The app is in English with an English–Bulgarian glossary of technical terms.' },
    ] },
    { eru: 11, kind: 'специфична', levels: ['II', 'III'], bg: 'Безопасност при работа с електроинсталации', en: 'Safety when working on electrical installations', outcomes: [
      { code: 'РУ 11.1', bg: 'Прилага инструкции за електробезопасност, противопожарна защита и хигиена на труда', en: 'Applies electrical-safety, fire-protection and hygiene instructions', coverage: 'outside', links: ['el-protection'], note: 'Regulatory and practical; the physics of fire risk (I²R heating) is covered.' },
      { code: 'РУ 11.2', bg: 'Използва лични предпазни средства и спазва правилата при работа под напрежение', en: 'Uses PPE and follows rules for live work', coverage: 'outside', links: [], note: 'Supervised practice only.' },
      { code: 'РУ 11.3', bg: 'Изпълнява дейности по заземяване и изолиране при ремонтни работи', en: 'Carries out earthing and isolation for repair work', coverage: 'outside', links: ['el-protection'], note: 'Supervised practice; the app explains the physics of earthing and insulation only.' },
    ] },
    { eru: 12, kind: 'специфична', levels: ['III'], bg: 'Оразмеряване на електрически инсталации', en: 'Sizing electrical installations', outcomes: [
      { code: 'РУ 12.1', bg: 'Извършва изчисления за електрически натоварвания и напречни сечения', en: 'Calculates loads and conductor cross-sections', coverage: 'partial', links: ['el-ohms-law-power', 'el-series-parallel', 'el-power-efficiency', 'el-load-estimation', 'el-conductors-insulators', 'el-conductor-resistance'], note: 'Load currents (I = P/V, parallel loads add), load profiles and maximum demand as ideas, conductor resistance, temperature effects and illustrative voltage drop are covered. Design factors and choosing a cross-section use normative tables and are taught in the course.' },
      { code: 'РУ 12.2', bg: 'Оразмерява защитни устройства, кабели и проводници', en: 'Sizes protective devices, cables and conductors', coverage: 'partial', links: ['el-protection', 'el-ohms-law-power'], note: 'Why devices are rated, thermal and magnetic tripping, and fault currents are covered; actual sizing follows norms.' },
      { code: 'РУ 12.3', bg: 'Подбира компоненти и материали в съответствие с изискванията на обекта', en: 'Selects components and materials for the site', coverage: 'partial', links: ['el-nameplates'], note: 'What ratings, protection classes, IP codes and breaking capacities mean is covered; selecting components for a real site follows the rules and is practical.' },
    ] },
    { eru: 13, kind: 'специфична', levels: ['III'], bg: 'Диагностика и автоматизация на електрически инсталации', en: 'Diagnostics and automation of installations', outcomes: [
      { code: 'РУ 13.1', bg: 'Извършва диагностика на инсталации и определя причините за неизправности', en: 'Diagnoses installations and finds causes of faults', coverage: 'partial', links: ['el-protection', 'el-series-parallel', 'el-fault-finding'], note: 'Systematic fault reasoning, voltage patterns of open circuits and high-resistance joints, and protective-device responses are covered on simulations; diagnostics on site is practical.' },
      { code: 'РУ 13.2', bg: 'Монтира системи за автоматизация, сигнализация и управление', en: 'Installs automation, signalling and control systems', coverage: 'partial', links: ['el-automation-basics', 'el-magnetism-induction'], note: 'Physics of relays and contactors, NO/NC contacts, self-holding start/stop logic, interlocks and sensors-as-contacts are covered; installing and commissioning control systems is practical work.' },
      { code: 'РУ 13.3', bg: 'Прилага съвременни методи за проверка на енергийна ефективност и електробезопасност', en: 'Applies modern methods for checking energy efficiency and electrical safety', coverage: 'partial', links: ['hs-work-energy-power', 'el-power-factor', 'el-protection'], note: 'Efficiency and energy (kWh) are covered; testing methods are supervised practice.' },
    ] },
    { eru: 14, kind: 'специфична', levels: ['III'], bg: 'Организация, контрол и отчетност', en: 'Organisation, supervision and records', outcomes: [
      { code: 'РУ 14.1', bg: 'Координира монтажни дейности с други специалисти и технически ръководител', en: 'Coordinates installation work with other specialists', coverage: 'outside', links: [], note: 'Professional practice.' },
      { code: 'РУ 14.2', bg: 'Води документация - дневници, протоколи, актове за въвеждане в експлоатация', en: 'Keeps records: logs, test reports, commissioning documents', coverage: 'outside', links: [], note: 'Professional practice; regulatory.' },
      { code: 'РУ 14.3', bg: 'Контролира последователността и качеството на дейностите на монтажния екип', en: 'Supervises the sequence and quality of the team’s work', coverage: 'outside', links: [], note: 'Professional practice.' },
    ] },
  ] as SyllabusUnit[],
};
