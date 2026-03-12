import { useState } from 'react';
import Layout from './components/Layout';
import ScanForm from './components/ScanForm';
import ScanProgress from './components/ScanProgress';
import ResultsTable from './components/ResultsTable';
import NetworkMap from './components/NetworkMap';
import ScanHistory from './components/ScanHistory';
import { ExportButton } from './components/ExportButton';
import { useScan } from './hooks/useScan';

type View = 'dashboard' | 'history';

function App() {
  const [view, setView] = useState<View>('dashboard');
  const { scanning, results, progress, portFeed, startScan, events } = useScan();

  return (
    <Layout view={view} onNavigate={setView}>
      {view === 'dashboard' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#00ff41] font-mono">
              Network Scanner
            </h2>
            <ExportButton results={results} />
          </div>

          <ScanForm onScan={startScan} disabled={scanning} />

          {scanning && (
            <ScanProgress progress={progress} portFeed={portFeed} />
          )}

          {results && (
            <>
              <NetworkMap events={events} totalPorts={results.total_ports_scanned} />
              <ResultsTable ports={results.ports} onSelectPort={() => {}} />
            </>
          )}
        </div>
      )}

      {view === 'history' && <ScanHistory />}
    </Layout>
  );
}

export default App;
