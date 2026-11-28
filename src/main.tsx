import { render } from 'preact';
import { App } from './app/App';
import { persistence } from './storage/persistence';
import './styles/app.css';

persistence.loadLocal();
render(<App />, document.getElementById('app')!);
// Account storage (claude.ai Artifact `db`) lights up later, if this view offers it.
void persistence.connectAccount();
