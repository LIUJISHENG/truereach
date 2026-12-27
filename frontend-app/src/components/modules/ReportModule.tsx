import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Loader2,
  Printer,
  Send,
  Sparkles,
} from 'lucide-react';
import type { ParcelDetail, SymbiosisScores } from '../../types';
import { cn, HelpTip } from '../ui';

export interface ReportModuleProps {
  parcel: ParcelDetail;
  scores: SymbiosisScores;
  aiText: string;
  aiLoading: boolean;
  onRunAi: (question?: string) => void;
  onDownloadDocx: () => Promise<void>;
  downloadingDocx: boolean;
}

function renderMarkdownBlocks(md: string) {
  const lines = md.split('\n');
  return lines.map((raw, idx) => {
    const line = raw.trim();
    if (!line) return <div key={idx} className="h-1.5" />;
    const headingMatch = line.match(/^(#{1,4})\s*(.+)$/);
    if (headingMatch) {
      return (
        <h4 key={idx} className="mt-3 mb-1 text-xs font-bold text-[#1D4ED8]">
          {headingMatch[2].replace(/\*\*/g, '')}
        </h4>
      );
    }
    const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
    const clean = (bulletMatch ? bulletMatch[1] : line)
      .replace(/\*\*(.+?)\*\*/g, '«$1»')
      .replace(/\*([^*]+)\*/g, '«$1»');
    const parts = clean.split(/(«.+?»)/g).map((seg, si) =>
      seg.startsWith('«') && seg.endsWith('»') ? (
        <strong key={si} className="font-semibold text-slate-900">
          {seg.slice(1, -1)}
        </strong>
      ) : (
        <span key={si}>{seg}</span>
      ),
    );
    if (bulletMatch) {
      return (
        <div key={idx} className="flex gap-1.5 pl-1 text-xs leading-relaxed text-slate-700">
          <span className="text-blue-600">•</span>
          <span>{parts}</span>
        </div>
      );
    }
    return (
      <p key={idx} className="text-xs leading-relaxed text-slate-700">
        {parts}
      </p>
    );
  });
}

export function ReportModule({
  parcel,
  scores,
  aiText,
  aiLoading,
  onRunAi,
  onDownloadDocx,
  downloadingDocx,
}: ReportModuleProps) {
  const [question, setQuestion] = useState('');
  const prof = parcel.clean_profile;
  const nimby = parcel.nimby_audit;
  const pp = prof?.purchasing_power_index ?? 65;

  const verdict = useMemo(() => {
    const net = scores.truereach_net_score;
    const ded = nimby?.total_deduct ?? 0;
    const effective = net + ded;
    if (effective >= 72 && pp >= 72) {
      return { tag: '优先推进 · 核心改善地块', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    }
    if (effective >= 58) {
      return { tag: '推荐跟进 · 做好隔断与退距排雷', color: 'bg-blue-50 text-[#1D4ED8] border-blue-200' };
    }
    return { tag: '审慎评估 · 配套绕行明显需折价', color: 'bg-rose-50 text-rose-700 border-rose-200' };
  }, [scores, nimby, pp]);

  const unitMix = useMemo(() => {
    if (pp >= 80) {
      return [
        { label: '140–170㎡ 四房', pct: 35, bg: 'bg-blue-500' },
        { label: '185–230㎡ 大平层', pct: 45, bg: 'bg-[#1D4ED8]' },
        { label: '260㎡+ 高端大户', pct: 20, bg: 'bg-slate-900' },
      ];
    }
    if (pp >= 62) {
      return [
        { label: '115–128㎡ 三房', pct: 22, bg: 'bg-blue-400' },
        { label: '140–168㎡ 主力四房', pct: 53, bg: 'bg-[#1D4ED8]' },
        { label: '185–210㎡ 大平层', pct: 25, bg: 'bg-slate-900' },
      ];
    }
    return [
      { label: '95–112㎡ 三房', pct: 45, bg: 'bg-blue-400' },
      { label: '120–138㎡ 四房', pct: 40, bg: 'bg-[#1D4ED8]' },
      { label: '145㎡+ 改善四房', pct: 15, bg: 'bg-slate-900' },
    ];
  }, [pp]);

  const quickQuestions = [
    '哪些周边配套看着近其实绕远路，对外宣传要注意什么？',
    '结合周边客群购买力，首开建议做什么面积段和主力户型？',
    '给出 3 条最适合本项目的线下拓客点位和执行建议。',
  ];

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || aiLoading) return;
    onRunAi(question.trim());
    setQuestion('');
  };

  return (
    <div className="space-y-4">
      {/* Header + Unified Export Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <h2 className="text-sm font-semibold text-slate-900">拿地定调与分析报告</h2>
          <HelpTip title="报告包含哪些内容？" align="left">
            <p>
              <b>Word 分析报告 (.docx)：</b>自动汇总当前地块的真实可达评分、受阻假近邻清单、550 米不利因素、客群购买力与下方的 AI 分析意见，下载后可直接编辑用于内部汇报。
            </p>
            <p>
              <b>打印 / 存 PDF：</b>直接输出一页纸汇报摘要。
            </p>
          </HelpTip>
        </div>

        <div className="no-print flex items-center gap-1.5">
          <button
            type="button"
            disabled={downloadingDocx}
            onClick={onDownloadDocx}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-xs font-medium text-white shadow-xs transition hover:bg-blue-800 disabled:opacity-60"
          >
            {downloadingDocx ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            下载 Word 报告
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
            title="打印或另存为 PDF"
          >
            <Printer className="h-3.5 w-3.5" />
            打印
          </button>
        </div>
      </div>

      {/* Executive Verdict Card */}
      <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs text-slate-500">综合研判定调</div>
            <div className="mt-0.5 text-sm font-bold text-slate-900">{parcel.name}</div>
          </div>
          <span className={cn('rounded-full border px-2.5 py-1 text-xs font-semibold', verdict.color)}>
            {verdict.tag}
          </span>
        </div>

        <div className="mt-3">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-600">建议主力户型配比</span>
            <span className="text-slate-500">
              {prof?.recommended_product_tier?.split('（')[0].replace(/^T\d\s*/, '') || '主流改善定位'}
            </span>
          </div>
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200">
            {unitMix.map((u) => (
              <div
                key={u.label}
                style={{ width: `${u.pct}%` }}
                className={cn(u.bg, 'h-full transition-all')}
                title={`${u.label}: ${u.pct}%`}
              />
            ))}
          </div>
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            {unitMix.map((u) => (
              <span key={u.label} className="inline-flex items-center gap-1">
                <span className={cn('h-2 w-2 rounded-full', u.bg)} />
                {u.label} <b className="tabular-nums text-slate-900">{u.pct}%</b>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Plain-Language Risk & Boundary Checklists */}
      <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-slate-200/80 bg-white p-3.5 text-xs">
        <div className="flex items-start gap-2">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
          <div className="leading-relaxed text-slate-700">
            <b className="text-slate-900">配套宣传避坑：</b>
            共识别并剔除 <b className="tabular-nums text-rose-600">{scores.excluded_total}</b> 处隔水或隔路绕行的假近邻配套（比传统画圆法挤出{' '}
            <b className="tabular-nums">{(scores.truereach_net_score - scores.naive_circle_score).toFixed(1)}</b> 分水分），对外宣传请勿直接标注直线距离。
          </div>
        </div>
        <div className="flex items-start gap-2">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-600" />
          <div className="leading-relaxed text-slate-700">
            <b className="text-slate-900">不利因素退距：</b>
            小区边界 550 米内检出 <b className="tabular-nums">{nimby?.count ?? 0}</b> 处不利因素（影响{' '}
            <b className="tabular-nums">{nimby?.total_deduct ?? 0}</b> 分），规划总图时建议利用绿化带或车库入口做好隔音退距。
          </div>
        </div>
        <div className="flex items-start gap-2">
          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
          <div className="leading-relaxed text-slate-700">
            <b className="text-slate-900">客观参考边界：</b>
            全部结论基于当前真实建成路网与近期人群分布，不包含尚未建成的远期规划道路或学校，具体定价请结合案场推盘节奏综合判断。
          </div>
        </div>
      </div>

      {/* AI Streaming Analyst Card */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-[#1D4ED8]" />
            <span className="text-xs font-semibold text-slate-900">AI 拿地与定位深度解读</span>
          </div>
          <button
            type="button"
            disabled={aiLoading}
            onClick={() => onRunAi('')}
            className="no-print inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#1D4ED8] transition hover:bg-blue-100 disabled:opacity-60"
          >
            {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
            {aiLoading ? '正在撰写解读...' : aiText ? '重新生成解读' : '一键生成深度解读'}
          </button>
        </div>

        {aiText ? (
          <div className="rounded-lg bg-slate-50/70 p-3">{renderMarkdownBlocks(aiText)}</div>
        ) : (
          <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/50 px-3 py-5 text-center text-xs text-slate-500">
            点击上方「一键生成深度解读」或下方快捷问题，系统将结合本宗地真实步行测算与客群数据给出通俗易懂的立项建议
          </div>
        )}

        <div className="no-print mt-3 space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {quickQuestions.map((q) => (
              <button
                key={q}
                type="button"
                disabled={aiLoading}
                onClick={() => onRunAi(q)}
                className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-[#1D4ED8] disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          <form onSubmit={handleAsk} className="flex items-center gap-1.5">
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="继续向 AI 顾问提问（例如：首开更适合推哪类户型？）"
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={aiLoading || !question.trim()}
              aria-label="发送问题"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1D4ED8] text-white transition hover:bg-blue-800 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
