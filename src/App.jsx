import { useState } from 'react';
import ReportList from './components/ReportList';
import ReportForm from './components/ReportForm';

function App() {
  const [activeTab, setActiveTab] = useState('list'); // 'list' or 'form'

  return (
    <div className="app-container">
      <header className="header">
        <div>
          <h1 className="t-h1">PSLAB Weekly Report</h1>
          <p className="t-caption" style={{ marginTop: '4px' }}>
            공동창업진 주간 업무 공유 보드
          </p>
        </div>
        
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'list' ? 'active' : ''}`}
            onClick={() => setActiveTab('list')}
          >
            모아보기
          </button>
          <button 
            className={`tab ${activeTab === 'form' ? 'active' : ''}`}
            onClick={() => setActiveTab('form')}
          >
            작성하기
          </button>
        </div>
      </header>

      <main>
        {activeTab === 'list' ? (
          <ReportList />
        ) : (
          <ReportForm onSaved={() => setActiveTab('list')} />
        )}
      </main>
    </div>
  );
}

export default App;
