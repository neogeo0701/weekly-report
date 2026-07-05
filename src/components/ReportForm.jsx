import { useState } from 'react';
import { getCurrentWeekId, formatWeekDisplay } from '../lib/date';
import { saveReport } from '../lib/db';

const AUTHORS = ['CEO 고대현', 'CPO 전동훈', 'CFO 김호민'];

export default function ReportForm({ onSaved }) {
  const [author, setAuthor] = useState(AUTHORS[0]);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const weekId = getCurrentWeekId();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return alert('내용을 입력해주세요.');
    
    setIsSubmitting(true);
    try {
      await saveReport({
        author,
        content,
        weekId
      });
      alert('저장되었습니다.');
      setContent('');
      if (onSaved) onSaved();
    } catch (err) {
      alert('저장에 실패했습니다.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card report-form">
      <div>
        <h2 className="t-h2">주간 보고 작성</h2>
        <p className="t-caption" style={{ marginTop: '4px' }}>
          이번 주 ({formatWeekDisplay(weekId)}) 업무 내용을 기록합니다.
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="input-group">
          <label className="input-label">작성자</label>
          <div className="radio-group">
            {AUTHORS.map(name => (
              <label key={name} className="radio-label">
                <input 
                  type="radio" 
                  name="author" 
                  value={name} 
                  checked={author === name}
                  onChange={(e) => setAuthor(e.target.value)}
                />
                {name}
              </label>
            ))}
          </div>
        </div>

        <div className="input-group">
          <label className="input-label">이번 주 진행 내용</label>
          <textarea 
            className="input-field" 
            placeholder="- 새로운 기능 배포 완료&#10;- 지표 분석 및 회의"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={isSubmitting}
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? '저장 중...' : '보고서 제출하기'}
        </button>
      </form>
    </div>
  );
}
