import { useMemo, useState } from 'preact/hooks';
import { Lab, Readout, Select, dnum } from './common';
import { FAULTS, NODES, lampLook, meterReading, solveBoard, type FaultId, type NodeId } from '../../models/faultboard';
import { FaultBoard } from '../figures/faults';

const pick = (except?: FaultId): FaultId => {
  const opts = FAULTS.map((f) => f.id).filter((f) => f !== except);
  return opts[Math.floor(Math.random() * opts.length)];
};

/** Hidden-fault simulator: probe node pairs with a voltmeter, then name the fault. */
export function FaultFinderLab() {
  const [fault, setFault] = useState<FaultId>(() => pick());
  const [red, setRed] = useState<NodeId>('P');
  const [black, setBlack] = useState<NodeId>('N');
  const [log, setLog] = useState<{ red: NodeId; black: NodeId; v: number }[]>([]);
  const [guess, setGuess] = useState<FaultId | ''>('');
  const [verdict, setVerdict] = useState<'' | 'right' | 'wrong'>('');
  const [tries, setTries] = useState(0);
  const [showHealthy, setShowHealthy] = useState(false);
  const s = useMemo(() => solveBoard(fault), [fault]);
  const healthy = useMemo(() => solveBoard('none'), []);
  const looks = {
    L1: lampLook(s.lamps.L1.P, healthy.lamps.L1.P),
    L2: lampLook(s.lamps.L2.P, healthy.lamps.L2.P),
    L3: lampLook(s.lamps.L3.P, healthy.lamps.L3.P),
  };
  const reading = meterReading(s, red, black);
  const newFault = () => { setFault(pick(fault)); setLog([]); setGuess(''); setVerdict(''); setTries(0); setRed('P'); setBlack('N'); };
  const record = () => setLog((l) => [...l, { red, black, v: reading }].slice(-12));
  const check = () => {
    if (!guess) return;
    setTries((t) => t + 1);
    setVerdict(guess === fault ? 'right' : 'wrong');
  };
  const nodeOpts = NODES.map((n) => ({ value: n, label: n }));
  const fmtV = (v: number) => `${dnum(Math.abs(v) < 0.005 ? 0 : v, 3)} V`;
  return (
    <Lab title="Fault finder: a simulated 12 V training board" onReset={newFault} wide
      assumptions={['A simulated extra-low-voltage (12 V DC) board with exactly one hidden fault. Lamps are fixed resistances (L1 4 Ω, L2 and L3 8 Ω each); the switch is closed; ideal battery and voltmeter.', 'Brightness is judged from each lamp’s power compared with a healthy board.', 'On real installations, live testing is done only by qualified persons or under supervision, with suitable test equipment and procedures. Nothing here is a procedure for live mains work. Simulation only.']}>
      <div class="stack">
        <div style={{ overflowX: 'auto' }} tabIndex={0} aria-label="Training board diagram (scrolls sideways on narrow screens)">
          <div style={{ minWidth: '540px' }}><FaultBoard looks={looks} probes={{ red, black }} showLooks /></div>
        </div>
        <div class="lab-body">
          <div class="controls">
            <Select id="ff-red" label="Red probe (+)" value={red} options={nodeOpts} onChange={setRed} />
            <Select id="ff-black" label="Black probe (−)" value={black} options={nodeOpts} onChange={setBlack} />
            <button type="button" class="btn secondary" onClick={record}>Record this reading</button>
            <label class="small"><input type="checkbox" checked={showHealthy} onChange={(e) => setShowHealthy((e.target as HTMLInputElement).checked)} /> Also show what a healthy board would read</label>
          </div>
          <div class="stack">
            <Readout items={[{ label: `voltmeter ${red} → ${black}`, value: fmtV(reading) }, ...(showHealthy ? [{ label: 'healthy board', value: fmtV(meterReading(healthy, red, black)) }] : []), { label: 'lamps', value: `L1 ${looks.L1} · L2 ${looks.L2} · L3 ${looks.L3}` }]} />
            {log.length > 0 && (
              <table class="small" aria-label="Recorded readings">
                <thead><tr><th scope="col">#</th><th scope="col">red</th><th scope="col">black</th><th scope="col">reading</th></tr></thead>
                <tbody>{log.map((m, i) => <tr key={i}><td>{i + 1}</td><td>{m.red}</td><td>{m.black}</td><td>{fmtV(m.v)}</td></tr>)}</tbody>
              </table>
            )}
            <Select id="ff-guess" label="Your diagnosis" value={guess} options={[{ value: '' as const, label: 'choose…' }, ...FAULTS.map((f) => ({ value: f.id, label: f.label }))]} onChange={(v) => { setGuess(v); setVerdict(''); }} />
            <div class="row">
              <button type="button" class="btn" onClick={check} disabled={!guess}>Check diagnosis</button>
              <button type="button" class="btn secondary" onClick={newFault}>New hidden fault</button>
            </div>
            <div role="status" aria-live="polite">
              {verdict === 'right' && <div class="feedback" data-status="correct"><span>Correct: {FAULTS.find((f) => f.id === fault)!.label}. You used {log.length} recorded reading{log.length === 1 ? '' : 's'} and {tries} attempt{tries === 1 ? '' : 's'}. Which single reading would have proved it most directly?</span></div>}
              {verdict === 'wrong' && <div class="feedback" data-status="incorrect"><span>Not consistent with the evidence yet. Compare the readings with a healthy board: where does the full 12 V appear, and where does the voltage disappear?</span></div>}
            </div>
          </div>
        </div>
      </div>
    </Lab>
  );
}
