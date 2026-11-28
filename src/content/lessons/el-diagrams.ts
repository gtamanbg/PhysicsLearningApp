import type { Lesson } from '../types';

const r = String.raw;

export const elCircuitDiagrams: Lesson = {
  kind: 'lesson',
  id: 'el-circuit-diagrams',
  version: 1,
  track: 'el',
  module: 'el-m2',
  title: 'Reading circuit diagrams: symbols, connections and drawing types',
  bgTitle: 'Разчитане на електрически схеми: символи, връзки и видове чертежи',
  status: 'learner-ready',
  summary: 'How electrical drawings encode a circuit: IEC symbols and their alternatives, nodes and what “connected” means, finding series and parallel parts in any layout, conductor designations and colours, and the difference between schematics, single-line diagrams and installation plans.',
  minutes: 55,
  objectives: [
    'Recognise the common IEC-style symbols for sources, loads, switching and protective devices, meters and earthing, and know that drawings may use variants explained in their legend.',
    'Read the topology of a diagram: identify nodes, distinguish a junction from a crossing, and decide which components are in series or in parallel regardless of how the drawing is laid out.',
    'Explain the purpose of block, schematic, single-line and wiring diagrams and of installation plans, and read the number of conductors on a single-line diagram.',
    'Use the designations L, L1–L3, N, PE and PEN and the harmonised conductor colours, and explain why colour alone never proves what a conductor is.',
  ],
  prerequisites: { required: ['el-series-parallel'], optional: ['hs-electrical-quantities'] },
  math: [
    { skill: 'Series and parallel resistance', why: 'After reading a diagram you usually reduce it to an equivalent resistance.', unit: 'math-fractions-ratios' },
    { skill: 'Rearranging V = IR', why: 'Each reduced part is analysed with Ohm’s law.', unit: 'math-rearranging' },
  ],
  opening: {
    question: 'Two drawings of the same circuit can look nothing alike: one neat and rectangular, one sprawling with long diagonal wires. How do you tell whether they really are the same circuit — and what can a drawing tell you that a photograph of the wiring cannot?',
    body: [
      r`A circuit diagram is not a picture of an installation. It is a statement about **connections**: which terminals are joined by conductors of negligible resistance. Lengths, angles and positions on the page carry no electrical meaning in a schematic. A photograph shows where cables run but hides which terminals are joined inside boxes and sheaths. A diagram shows exactly that and nothing else.`,
      r`The national standard for the profession lists reading and using symbols and simple diagrams among its basic outcomes (РУ 3.2, 10.1, 10.2 in ДОС 071302). This lesson covers the physics-and-logic side of that skill. Reading full project documentation for a building is practised with real drawings in your training.`,
    ],
  },
  sections: [
    {
      id: 'symbols',
      title: 'Symbols: a shared vocabulary',
      blocks: [
        { t: 'p', text: r`European drawings use symbols based on the international standard IEC 60617. Each symbol names a _function_, not a particular product: the rectangle means “a resistance”, whether it is a carbon-film resistor or a heating element. Symbols are drawn with their connection points (terminals) at the ends of short leads, so it is always clear where a conductor attaches.` },
        { t: 'figure', figure: { fig: 'symbol-sheet', caption: 'Common symbols in IEC style with English and Bulgarian names. The last two are installation-plan symbols, which show the position of devices on a floor plan rather than their circuit connections.', alt: 'A two-column table of symbols. Cell: long and short parallel plates. AC source: circle containing a sine wave. Resistor: small rectangle. Variable resistor: rectangle crossed by an arrow. Capacitor: two parallel plates. Inductor: a row of semicircular loops. Lamp: circle with a cross. Diode: triangle pointing at a bar. Motor: circle with M. Generator: circle with G. Transformer: two overlapping circles. Switch: an angled blade, shown open. Fuse: rectangle with a line through it. Circuit-breaker: switch with a small cross at its contact. RCD: switch with a small ellipse marked IΔ. Ammeter: circle with A. Voltmeter: circle with V. Junction: T-shaped join with a dot. Crossing: two lines crossing without a dot. Earth: three horizontal lines of decreasing length. Protective earth: earth symbol inside a circle. Plan symbols: a socket outlet as a half-circle with a bar, and a one-way switch as a small circle with an angled stroke.' } },
        { t: 'callout', kind: 'note', title: 'Alternative notation', body: [
          r`US (ANSI) drawings show a resistor as a zig-zag and often draw ground and circuit-breakers differently. Manufacturers and older Bulgarian drawings may use variants of the IEC shapes. A competent reader checks the **legend** (легенда) of the drawing set before interpreting anything.`,
          r`Switches and contacts are drawn in their **normal state**: with no power applied and nothing operated. An “open” switch on the drawing may well be closed in the building at the moment you look at it.`,
        ] },
      ],
    },
    {
      id: 'topology',
      title: 'Topology: what is connected to what',
      blocks: [
        { t: 'p', text: r`In a schematic, every line is an ideal conductor. Everything joined by lines, with no component in between, is one **node** (възел) and is at a single potential. Reading a diagram therefore starts with finding the nodes: colour, number or name each set of joined lines. Then a component’s electrical position is fully described by the two nodes its terminals touch.` },
        { t: 'list', items: [
          r`**Junction dot** — lines that meet at a dot are connected.`,
          r`**Crossing without a dot** — lines that cross are _not_ connected. (Some older drawings use a small hop; good practice avoids four-way junctions so that a missing dot cannot mislead.)`,
          r`**Series** — two components are in series when they share a node that nothing else is connected to, so the same current must pass through both.`,
          r`**Parallel** — components are in parallel when they are connected between the _same pair of nodes_, so they have the same voltage across them, however far apart they are drawn.`,
        ] },
        { t: 'figure', figure: { fig: 'node-circuit', caption: 'Four nodes A–D. R2 and R3 both join B to C, so they are in parallel even though they are drawn side by side. The lamp joins A to D, the same pair of nodes as the source, so it has the full source voltage across it.', alt: 'Circuit diagram: a 12 V cell between node A at top left and node D at bottom left. R1 (4 ohms) from A to B along the top. R2 (6 ohms) and R3 (12 ohms) drawn vertically, each from B at the top to C at the bottom. R4 (2 ohms) from C to D along the bottom. A lamp connected by a long wire from A over the top, down the right-hand side and back along the bottom to D.' } },
        {
          t: 'example', example: {
            title: 'Worked example 1 — reading and reducing a drawn network',
            situation: r`In the four-node circuit above (ideal 12 V source; R1 = 4 Ω, R2 = 6 Ω, R3 = 12 Ω, R4 = 2 Ω), find the current through R1 and the voltage across the lamp.`,
            known: [r`$V = 12\ \mathrm{V}$ between A and D`, r`R1: A–B; R2 and R3: B–C; R4: C–D; lamp: A–D`],
            unknown: r`$I_1$ and $V_\text{lamp}$`,
            model: 'Ideal source and wires; ohmic resistors; read the node list first, then reduce.',
            relations: [r`R_{23} = \frac{R_2 R_3}{R_2 + R_3}`, r`R_\text{chain} = R_1 + R_{23} + R_4`, r`I_1 = \frac{V}{R_\text{chain}}`],
            substitute: [r`R_{23} = \frac{6 \times 12}{18}\ \Omega = 4\ \Omega`, r`R_\text{chain} = 4 + 4 + 2 = 10\ \Omega, \quad I_1 = \frac{12\ \mathrm{V}}{10\ \Omega}`],
            result: r`I_1 = 1.2\ \mathrm{A}, \qquad V_\text{lamp} = 12\ \mathrm{V}`,
            interpret: 'The lamp is a separate branch between A and D, so it receives the full source voltage whatever happens in the resistor chain. The chain draws 1.2 A; the source supplies that plus the lamp’s current.',
            check: r`Voltages around the chain: $1.2 \times 4 + 1.2 \times 4 + 1.2 \times 2 = 4.8 + 4.8 + 2.4 = 12\ \mathrm{V}$ ✓ (Kirchhoff’s voltage law).`,
            commonMistakes: ['Treating R2 and R3 as series because they are drawn one after the other on the page.', 'Including the lamp in the chain: it is in parallel with the whole chain.'],
          },
        },
      ],
    },
    {
      id: 'designations',
      title: 'Conductor designations and colours',
      blocks: [
        { t: 'p', text: r`Installation drawings name conductors by function. **L** (or **L1, L2, L3** in a three-phase system) is a line conductor, normally at a dangerous voltage relative to earth. **N** is the neutral, the return path connected to the supply’s neutral point. **PE** is the protective conductor, which joins exposed metal parts to the earthing system and carries current only under fault. **PEN** is a single conductor combining the PE and N functions, found in TN-C parts of a system.` },
        { t: 'figure', figure: { fig: 'conductor-colours', caption: 'Harmonised European identification colours (EN 60445): line brown, black or grey; neutral blue; protective conductor green-and-yellow, which must not be used for anything else.', alt: 'Three rows. Line conductors L, L1, L2, L3: brown, black and grey samples. Neutral N: a blue sample. Protective conductor PE: a green sample with yellow stripes. A note: colours of older installations may differ; never decide what a conductor is from its colour alone.' } },
        { t: 'callout', kind: 'safety', title: 'Colour is information, not proof', body: [r`Older installations may use different colours, a previous worker may have used a conductor for the wrong function, and a neutral can carry current and a dangerous voltage. Whether a conductor is live is established only by approved testing procedures, learned and practised under supervision — never by colour, by a drawing, or by the position of a switch.`] },
        { t: 'callout', kind: 'jurisdiction', title: 'Which standard applies', body: [r`Colours and designations follow the European harmonised standard EN 60445, adopted in Bulgaria as a БДС standard. This app has not consulted the standard text; your course will give the exact rules, including how existing older installations are to be treated.`] },
      ],
    },
    {
      id: 'drawing-types',
      title: 'Types of drawing and what each is for',
      blocks: [
        { t: 'p', text: r`Different drawings answer different questions about the same installation. A **block (structural) diagram** (структурна схема) shows the main parts and the flow of energy or signals between them, without detail. A **schematic (circuit) diagram** (принципна схема) shows every conductor and how the circuit _works_. A **single-line diagram** (еднолинейна схема) draws each circuit as one line, which is what distribution boards are documented with. A **wiring diagram** (монтажна схема) shows actual terminals and how conductors are attached. An **installation plan** (план на инсталацията) shows _where_ devices and cable routes are in the building.` },
        { t: 'figure', figure: { fig: 'diagram-types', caption: 'One lighting circuit drawn three ways. The schematic explains operation; the single-line diagram summarises the circuit and its protection; the plan locates the devices in the room.', alt: 'Left: schematic with L through a 10 A circuit-breaker and a switch to a lamp, N returning, and PE (dashed green) to the luminaire body. Middle: single-line diagram, one line from the board through a 10 A breaker to the lamp, with three oblique strokes and the note three conductors. Right: floor plan of a room with a door, a ceiling luminaire, a switch beside the door and a cable route marked with three strokes.' } },
        { t: 'p', text: r`On a single-line diagram the number of conductors in a cable is shown by short oblique strokes across the line, or by one stroke and a number. Device ratings, cable types and cross-sections are written beside the line. Reading these marks correctly matters: “3 conductors” on a lighting circuit normally means L, N and PE.` },
        {
          t: 'example', example: {
            title: 'Worked example 2 — what a single-line entry tells you',
            style: 'faded',
            situation: r`A single-line diagram shows a socket circuit: a line with three strokes, protected by a 16 A circuit-breaker, feeding four socket outlets. The designer’s note says the expected simultaneous load is a 2000 W kettle and a 1200 W heater (both resistive) at 230 V. How many conductors are in the cable, and what current flows in its line conductor under that load?`,
            known: [r`three strokes ⇒ three conductors (L, N, PE)`, r`$P = 2000 + 1200 = 3200\ \mathrm{W}$`, r`$V = 230\ \mathrm{V}$`],
            unknown: r`number of conductors; $I$`,
            model: 'Parallel resistive loads at nominal voltage; RMS values.',
            relations: [r`I = \frac{P_\text{total}}{V}`],
            substitute: [r`I = \frac{3200\ \mathrm{W}}{230\ \mathrm{V}}`],
            result: r`3\ \text{conductors}, \qquad I \approx 13.9\ \mathrm{A}`,
            interpret: 'Below the 16 A rating, so the breaker should not trip from this load. Whether the cable and breaker are appropriate is decided by the designer from norms, not by this arithmetic.',
            check: r`Each load separately: $8.70 + 5.22 = 13.9\ \mathrm{A}$ ✓ (parallel branch currents add).`,
          },
        },
      ],
    },
  ],
  practice: [
    { id: 'cd-p1', kind: 'mcq', format: 'diagram', difficulty: 1, skills: ['phys:symbols'], prompt: 'Which component does this symbol represent?', figure: { fig: 'symbol-card', props: { k: 'fuse' }, caption: 'A symbol.', alt: 'A rectangle with a straight line running through it along its length, with leads at both ends.' }, options: [
      { id: 'a', text: 'Resistor', correct: false, explain: 'A resistor is a plain rectangle; the line through the middle marks a fuse.' },
      { id: 'b', text: 'Fuse', correct: true, explain: 'IEC fuse: a rectangle with the conductor drawn through it.' },
      { id: 'c', text: 'Capacitor', correct: false, explain: 'A capacitor is two parallel plates.' },
      { id: 'd', text: 'Switch', correct: false, explain: 'A switch is an angled blade.' },
    ], hints: { concept: 'Compare with the symbol sheet: what distinguishes it from a plain rectangle?', relation: 'The line through the body represents a conductor that melts.', partial: 'It is a protective device.', solution: 'Fuse.' } },
    { id: 'cd-p2', kind: 'mcq', format: 'diagram', difficulty: 1, skills: ['phys:topology'], prompt: 'Two lines cross on a schematic. There is no dot at the crossing. What does this mean?', options: [
      { id: 'a', text: 'The conductors are connected', correct: false, explain: 'A connection is shown by a dot.' },
      { id: 'b', text: 'The conductors are not connected', correct: true, explain: 'Without a junction dot, crossing lines simply pass each other.' },
      { id: 'c', text: 'A short circuit', correct: false, explain: 'Nothing is joined here.' },
      { id: 'd', text: 'It depends on the colour of the lines', correct: false, explain: 'Connection is shown by the dot, not by colour.' },
    ], hints: { concept: 'How does a drawing show that conductors are joined?', relation: 'Junction = dot.', partial: 'No dot here.', solution: 'Not connected.' } },
    { id: 'cd-p3', kind: 'mcq', format: 'diagram', difficulty: 2, skills: ['phys:topology'], prompt: 'In the four-node circuit, which statement is correct?', figure: { fig: 'node-circuit', props: { values: false }, caption: 'Nodes A–D.', alt: 'Source between A and D; R1 from A to B; R2 and R3 each from B to C; R4 from C to D; lamp from A to D.' }, options: [
      { id: 'a', text: 'R2 and R3 are in series because one is drawn after the other', correct: false, explain: 'Both connect B to C: the same pair of nodes means parallel.' },
      { id: 'b', text: 'R1 and R4 are in parallel because both are horizontal', correct: false, explain: 'Orientation on the page has no electrical meaning.' },
      { id: 'c', text: 'The lamp is in parallel with the source and with the whole resistor chain', correct: true, explain: 'The lamp connects A to D, the same nodes as the source and the ends of the chain.' },
      { id: 'd', text: 'The lamp is in series with R1', correct: false, explain: 'They share node A, but other components also connect to A, so no single current is forced through both.' },
    ], hints: { concept: 'List the two nodes for each component.', relation: 'Same pair of nodes ⇒ parallel.', partial: 'Lamp: A–D. Source: A–D.', solution: 'Option (c).' } },
    { id: 'cd-p4', kind: 'numeric', format: 'diagram', difficulty: 2, skills: ['phys:topology', 'phys:parallel'], prompt: r`In the four-node circuit (12 V; R1 = 4 Ω, R2 = 6 Ω, R3 = 12 Ω, R4 = 2 Ω), what current flows through R3?`, figure: { fig: 'node-circuit', caption: 'The four-node circuit with values.', alt: 'As above, with R1 4 ohms, R2 6 ohms, R3 12 ohms, R4 2 ohms and a 12 V cell.' }, label: 'I₃ =', answer: { value: 0.4, unit: 'A' }, misconceptions: [{ value: 1.2, unit: 'A', tag: 'model', message: 'That is the current in R1, the total for the parallel pair. It divides between R2 and R3.' }, { value: 0.8, unit: 'A', tag: 'model', message: 'That is the current in R2; the larger resistor R3 takes the smaller share.' }, { value: 1, unit: 'A', tag: 'model', message: '12 V ÷ 12 Ω assumes R3 has the full source voltage across it; it only has the voltage between B and C.' }],
      hints: { concept: 'First find the voltage between B and C.', relation: r`$R_{23} = 4\ \Omega$; chain $= 10\ \Omega$; $I_1 = 1.2\ \mathrm{A}$`, partial: r`$V_{BC} = 1.2 \times 4 = 4.8\ \mathrm{V}$`, solution: r`$I_3 = 4.8 / 12 = 0.4\ \mathrm{A}$` } },
    { id: 'cd-p5', kind: 'mcq', format: 'conceptual', difficulty: 1, skills: ['phys:conductor-id'], prompt: 'Which conductor function is identified by green-and-yellow insulation in harmonised European colours?', options: [
      { id: 'a', text: 'Neutral (N)', correct: false, explain: 'Neutral is blue.' },
      { id: 'b', text: 'Protective conductor (PE)', correct: true, explain: 'Green-and-yellow is reserved for the protective function.' },
      { id: 'c', text: 'Line conductor of a lighting circuit', correct: false, explain: 'Line conductors are brown, black or grey.' },
      { id: 'd', text: 'Any conductor, as long as it is labelled', correct: false, explain: 'Green-and-yellow may not be used for any other function.' },
    ], hints: { concept: 'One colour combination is reserved for safety.', relation: 'Blue = N; brown/black/grey = L.', partial: 'The remaining one…', solution: 'PE.' } },
    { id: 'cd-p6', kind: 'numeric', format: 'diagram', difficulty: 2, skills: ['phys:single-line'], prompt: r`A single-line diagram shows a circuit line with **5** oblique strokes leading to a three-phase motor. Assuming the strokes give the number of conductors, how many conductors does the cable contain?`, label: 'n =', answer: { value: 5, unit: '' }, misconceptions: [{ value: 1, tag: 'reading', message: 'A single-line diagram draws one line per circuit; the strokes give the number of conductors.' }, { value: 3, tag: 'reading', message: 'Three-phase has three line conductors, but count the strokes: here five (L1, L2, L3, N, PE).' }],
      hints: { concept: 'What do the oblique strokes encode?', relation: 'One stroke per conductor.', partial: 'Count them.', solution: '5 (L1, L2, L3, N, PE)' } },
    { id: 'cd-p7', kind: 'mcq', format: 'conceptual', difficulty: 2, skills: ['phys:drawing-types'], prompt: 'You need to know at which height and wall position the socket outlets of a kitchen are to be mounted. Which drawing do you look at?', options: [
      { id: 'a', text: 'The schematic diagram', correct: false, explain: 'A schematic shows connections and operation, not positions.' },
      { id: 'b', text: 'The installation plan (with its notes)', correct: true, explain: 'Plans locate devices and cable routes in the building.' },
      { id: 'c', text: 'The single-line diagram of the board', correct: false, explain: 'It summarises circuits and protection, not positions.' },
      { id: 'd', text: 'A block diagram', correct: false, explain: 'Block diagrams show main parts and flows only.' },
    ], hints: { concept: 'Which drawing answers “where”?', relation: 'Schematic = how; plan = where.', partial: 'Positions in a room…', solution: 'The installation plan.' } },
    { id: 'cd-p8', kind: 'open', format: 'explanation', difficulty: 2, skills: ['phys:topology'], prompt: 'A colleague redraws a schematic neatly, moving components and straightening wires, and asks whether the circuit has changed. Explain how you would check, and what would count as a real change.', rubric: ['States that only connections (which terminals share a node) matter, not positions, lengths or angles.', 'Describes a concrete check: label the nodes on both drawings and compare each component’s pair of nodes (or compare the node lists).', 'Identifies real changes: a component moved to a different pair of nodes, an added or removed junction dot, or a crossing turned into a connection.'], modelAnswer: 'A schematic only says which terminals are joined. I would number every node on the original, including each junction dot, and note the pair of nodes each component touches. Then I would do the same on the new drawing and compare the two lists. If every component still connects the same pair of nodes, the circuit is unchanged, however different it looks. A real change is any component ending up between a different pair of nodes, for example because a junction dot was added or lost, or a crossing became a connection.',
      hints: { concept: 'What information does a schematic actually contain?', relation: 'Nodes and which component joins which nodes.', partial: 'Compare node lists.', solution: 'See the model answer.' } },
  ],
  review: {
    points: [
      'A schematic records connections only; positions, lengths and angles carry no electrical meaning.',
      'Nodes: everything joined by lines is one node. A dot joins crossing lines; crossing without a dot does not.',
      'Series: a node shared only by two components. Parallel: components between the same pair of nodes.',
      'L/L1–L3, N, PE, PEN; harmonised colours brown/black/grey, blue, green-and-yellow — informative, never proof.',
      'Schematic = how it works; single-line = circuits and protection; wiring diagram = terminals; plan = where.',
    ],
  },
  connections: [
    { id: 'el-series-parallel', relation: 'foundation', note: 'Series and parallel rules used after reading the drawing.' },
    { id: 'el-instruments', relation: 'application', note: 'Where meters are drawn and connected.' },
    { id: 'el-kirchhoff', relation: 'extension', note: 'Networks that cannot be reduced to series and parallel parts.' },
    { id: 'el-protection', relation: 'application', note: 'PE, earthing and protective devices on drawings.' },
    { id: 'hs-electrical-quantities', relation: 'foundation', note: 'The basic legend and meter symbols.' },
  ],
  sources: [
    { source: 'bg-dos-071302', locator: 'Section 3.2, ЕРУ 3 (РУ 3.2), ЕРУ 5 (РУ 5.1) and ЕРУ 10 (РУ 10.1–10.4)', usedFor: 'Scope: symbols, schematic and structural diagrams, installation plans.' },
    { source: 'osx-cp2e', locator: 'Chapter 21 “Circuits and DC Instruments”, section 21.1 “Resistors in Series and Parallel”', usedFor: 'Reducing networks read from a diagram.' },
    { source: 'iec-60617', locator: 'Graphical symbols for diagrams — named only; not consulted', usedFor: 'Origin of the European symbol conventions.' },
    { source: 'en-60445', locator: 'Identification of conductors by colours — named only; not consulted', usedFor: 'Origin of the harmonised colour convention.' },
  ],
  glossary: ['schematic-diagram', 'single-line-diagram', 'block-diagram', 'wiring-diagram', 'installation-plan', 'junction', 'line-conductor', 'neutral', 'protective-conductor', 'pen-conductor', 'legend-drawing'],
  formulas: ['f-series', 'f-parallel'],
  scopeNote: 'Universal: reading connections and symbols. Jurisdiction-dependent: exact symbol variants, colours for existing installations, documentation requirements (БДС/EN/IEC, Bulgarian rules). Supervised only: identifying conductors in real installations, which requires approved test procedures.',
};
