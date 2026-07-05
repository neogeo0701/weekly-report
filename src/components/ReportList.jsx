import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getCurrentWeekId, getPreviousWeekId, getNextWeekId, formatWeekDisplay } from '../lib/date';
import { getReportsByWeek, isUsingMockDB } from '../lib/db';

const AUTHORS = ['CEO 고대현', 'CPO 전동훈', 'CFO 김호민'];

export default function ReportList() {
  const [currentWeekId, setCurrentWeekId] = useState(getCurrentWeekId());
  const [reports, setReports] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function loadReports() {
      setIsLoading(true);
      try {
        const data = await getReportsByWeek(currentWeekId);
        setReports(data);
      } catch (err) {
        console.error('Failed to load reports', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadReports();
  }, [currentWeekId]);

  const handlePrevWeek = () => setCurrentWeekId(getPreviousWeekId(currentWeekId));
  const handleNextWeek = () => setCurrentWeekId(getNextWeekId(currentWeekId));

  return (
    <div>
      {isUsingMockDB && (
        <div className="case-alert" style={{ marginBottom: '24px' }}>
          <span className="case-alert__label">안내 (임시 모드)</span>
          <span className="case-alert__body">
            현재 데이터베이스(Firebase)가 연결되지 않아 내 브라우저(로컬)에만 저장되고 있습니다. 다른 사람과 공유하려면 환경변수에 Firebase 설정을 추가해주세요.
          </span>
        </div>
      )}

      <div className="week-selector">
        <button className="week-nav-btn" onClick={handlePrevWeek}>
          <ChevronLeft size={20} />
        </button>
        <span className="week-display">{formatWeekDisplay(currentWeekId)}</span>
        <button className="week-nav-btn" onClick={handleNextWeek}>
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="report-list">
        {isLoading ? (
          <div className="empty-state">불러오는 중...</div>
        ) : (
          AUTHORS.map(author => {
            const authorReports = reports.filter(r => r.author === author);
            
            return (
              <div key={author} className="card report-item">
                <div className="report-header">
                  <div className="report-author">{author}</div>
                  <div className="report-date">
                    {authorReports.length > 0 
                      ? new Date(authorReports[0].createdAt).toLocaleDateString()
                      : '미작성'
                    }
                  </div>
                </div>
                {authorReports.length > 0 ? (
                  <div className="report-content">
                    {authorReports[0].content}
                  </div>
                ) : (
                  <div className="report-content" style={{ color: 'var(--color-slate)', fontStyle: 'italic' }}>
                    아직 이번 주 보고서를 작성하지 않았습니다.
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
