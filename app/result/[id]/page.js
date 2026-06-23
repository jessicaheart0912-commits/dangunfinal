'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import LayoutShell from '@/components/LayoutShell';
import SectionCard from '@/components/SectionCard';

export default function ResultPage({ params }) {
  const [report, setReport] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const local = window.localStorage.getItem(`report:${params.id}`);
      const session = window.sessionStorage.getItem(`report:${params.id}`);
      const latest = window.localStorage.getItem('latest-report');
      const raw = local || session || latest;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.id === params.id) {
          setReport(parsed);
        }
      }
    } catch (error) {
      console.error('report load failed', error);
    } finally {
      setReady(true);
    }
  }, [params.id]);

  if (!ready) {
    return (
      <LayoutShell>
        <SectionCard eyebrow="LOADING RESULT" title="무료 결과를 불러오는 중입니다" accent>
          <p className="lead">입력한 사주 정보를 기준으로 방금 생성한 결과를 연결하고 있어요.</p>
        </SectionCard>
      </LayoutShell>
    );
  }

  if (!report) {
    return (
      <LayoutShell>
        <SectionCard eyebrow="EMPTY STATE" title="결과를 찾을 수 없어요">
          <p className="lead">브라우저를 새로 바꾸었거나 임시 결과 연결이 끊어졌습니다. 같은 기기에서 다시 생성해 주세요.</p>
          <Link href="/saju" className="primary-button">다시 생성</Link>
        </SectionCard>
      </LayoutShell>
    );
  }

  return (
    <LayoutShell>
      <SectionCard eyebrow="FREE RESULT" title={`${report.input.name}님의 무료 사주 요약`} accent>
        <p className="lead">{report.summary}</p>
        <div className="tag-row">
          <span className="tag">강한 기운 {report.metadata.dominantElement}</span>
          <span className="tag">보완 기운 {report.metadata.weakElement}</span>
          <span className="tag">기질 {report.metadata.tone}</span>
        </div>
      </SectionCard>

      <SectionCard eyebrow="BASIC READING" title="기본 해석">
        <ul className="bullet-list">
          {report.basic.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </SectionCard>

      <SectionCard eyebrow="TODAY PREVIEW" title="오늘 흐름 미리보기">
        <p className="lead">{report.todayPreview}</p>
      </SectionCard>

      <SectionCard eyebrow="PREMIUM PAYWALL" title="여기서부터 더 깊은 사주 흐름이 열립니다" accent>
        <p className="lead">무료 결과는 핵심 흐름만 먼저 보여줍니다. 상세 리포트에서는 연애, 재물, 직업, 관계 흐름을 더 깊게 확인할 수 있어요.</p>
        <ul className="bullet-list blurred">
          {report.premium.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="button-row">
          <Link href={`/checkout?product=saju_premium_report&reportId=${report.id}`} className="primary-button">내 상세 사주 이어서 보기 · 29,900원</Link>
          <Link href={`/checkout?product=premium_30d&reportId=${report.id}`} className="ghost-button">30일 프리미엄 열기 · 55,000원</Link>
        </div>
      </SectionCard>
    </LayoutShell>
  );
}
