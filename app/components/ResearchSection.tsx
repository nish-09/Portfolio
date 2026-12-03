'use client';

import { StorySection } from './StorySection';
import { RESEARCH_CONFIG } from '@/config/research.config';

function ArchitectureDiagram() {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/70 p-4 sm:p-6 overflow-x-auto">
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-white/45">
          Pipeline Architecture
        </span>
        <span className="text-[11px] font-mono text-purple-300/80">
          LangGraph · STM / LTM · MMR
        </span>
      </div>
      <svg
        viewBox="0 0 920 220"
        className="w-full min-w-[640px] h-auto"
        role="img"
        aria-label="ARGMT architecture diagram showing Query Processor, Adaptive Memory Router, Dynamic Depth and Hybrid Retriever, Relevance Scorer and MMR, LLM Generation, and Feedback Consolidation Loop"
      >
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(192,132,252,0.8)" />
          </marker>
        </defs>

        {/* Nodes */}
        {[
          { x: 16, y: 40, w: 130, h: 64, title: 'Query Processor', sub: 'Intent · Entities' },
          { x: 176, y: 40, w: 145, h: 64, title: 'Memory Router', sub: 'STM / LTM / Skip' },
          { x: 351, y: 40, w: 155, h: 64, title: 'Hybrid Retriever', sub: 'Depth + Vector/BM25' },
          { x: 536, y: 40, w: 165, h: 64, title: 'Relevance & MMR', sub: 'Sim · Recency · Imp' },
          { x: 731, y: 40, w: 170, h: 64, title: 'Context & LLM', sub: 'Budget Trim · Answer' },
        ].map((node) => (
          <g key={node.title}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={node.h}
              rx={12}
              fill="rgba(255,255,255,0.04)"
              stroke="rgba(168,85,247,0.4)"
              strokeWidth={1.2}
            />
            <text
              x={node.x + node.w / 2}
              y={node.y + 27}
              textAnchor="middle"
              fill="#ffffff"
              fontSize="12"
              fontWeight="700"
              fontFamily="ui-monospace, monospace"
            >
              {node.title}
            </text>
            <text
              x={node.x + node.w / 2}
              y={node.y + 46}
              textAnchor="middle"
              fill="rgba(255,255,255,0.55)"
              fontSize="10"
              fontFamily="ui-monospace, monospace"
            >
              {node.sub}
            </text>
          </g>
        ))}

        {/* Forward arrows */}
        {[
          [146, 72, 174, 72],
          [321, 72, 349, 72],
          [506, 72, 534, 72],
          [701, 72, 729, 72],
        ].map(([x1, y1, x2, y2], idx) => (
          <line
            key={idx}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="rgba(192,132,252,0.75)"
            strokeWidth={1.5}
            markerEnd="url(#arrow)"
          />
        ))}

        {/* Feedback & Consolidation loop */}
        <rect
          x={280}
          y={144}
          width={360}
          height={54}
          rx={12}
          fill="rgba(74,222,128,0.06)"
          stroke="rgba(74,222,128,0.35)"
          strokeWidth={1.2}
        />
        <text
          x={460}
          y={168}
          textAnchor="middle"
          fill="#86efac"
          fontSize="12"
          fontWeight="700"
          fontFamily="ui-monospace, monospace"
        >
          Feedback Analyzer &amp; Consolidation Engine
        </text>
        <text
          x={460}
          y={185}
          textAnchor="middle"
          fill="rgba(255,255,255,0.55)"
          fontSize="10"
          fontFamily="ui-monospace, monospace"
        >
          Confirm / Correct / Ignore → Update LTM Importance · STM → LTM Promotion
        </text>

        <path
          d="M 816 104 L 816 171 L 642 171"
          fill="none"
          stroke="rgba(74,222,128,0.55)"
          strokeWidth={1.3}
          strokeDasharray="4 4"
          markerEnd="url(#arrow)"
        />
        <path
          d="M 280 171 L 248 171 L 248 106"
          fill="none"
          stroke="rgba(74,222,128,0.55)"
          strokeWidth={1.3}
          strokeDasharray="4 4"
          markerEnd="url(#arrow)"
        />
      </svg>
    </div>
  );
}

export default function ResearchSection() {
  const {
    title,
    status,
    abstract,
    novelContributions,
    evaluationSetup,
    results,
    coAuthors,
    links,
  } = RESEARCH_CONFIG;

  return (
    <StorySection
      id="research"
      aria-labelledby="research-heading"
      className="relative z-20 w-full min-w-0 max-w-[100vw] py-14 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-transparent"
    >
      <div className="w-full max-w-6xl mx-auto space-y-10">
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-xs sm:text-sm font-mono tracking-[0.22em] text-white/40 uppercase mb-3">
            Research · {status}
          </p>
          <h2
            id="research-heading"
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight"
          >
            {title}
          </h2>
          <p className="mt-4 text-xs sm:text-sm font-mono text-white/55">
            Authors:{' '}
            {coAuthors.map((author, idx) => (
              <span key={author.name}>
                {idx > 0 ? ', ' : ''}
                {author.github ? (
                  <a
                    href={author.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/80 hover:text-purple-300 underline underline-offset-4"
                  >
                    {author.name}
                  </a>
                ) : (
                  author.name
                )}
              </span>
            ))}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/70 p-6 sm:p-8 space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-purple-300">
            Abstract
          </h3>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            {abstract}
          </p>
        </div>

        <ArchitectureDiagram />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-white/10 bg-black/70 p-6 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-purple-300">
              What&rsquo;s Novel
            </h3>
            <ul className="space-y-3">
              {novelContributions.map((item) => (
                <li key={item.title} className="text-sm text-white/75 leading-relaxed">
                  <span className="font-semibold text-white">{item.title}: </span>
                  {item.detail}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/70 p-6 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-300">
              Evaluation &amp; Results
            </h3>
            <p className="text-xs font-mono text-white/60 leading-relaxed">
              Dataset: {evaluationSetup.dataset}
            </p>
            <div className="text-xs text-white/65 space-y-1.5">
              <p className="font-mono text-white/45 uppercase tracking-wider">Baselines</p>
              <p>{evaluationSetup.baselines.join(' · ')}</p>
            </div>
            {results.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-white/45">
                      <th className="py-2 pr-3">Setup</th>
                      <th className="py-2 pr-3">Metric</th>
                      <th className="py-2">Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((row) => (
                      <tr key={`${row.setup}-${row.metric}`} className="border-b border-white/5">
                        <td className="py-2 pr-3 text-white/80">{row.setup}</td>
                        <td className="py-2 pr-3 text-white/60">{row.metric}</td>
                        <td className="py-2 text-emerald-300">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-xs font-mono text-amber-300/80 border border-amber-400/20 bg-amber-400/5 rounded-xl p-3">
                {evaluationSetup.pendingNotice}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={links.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full border border-white/20 bg-white/5 text-sm font-mono text-white hover:bg-white/10 transition-colors"
          >
            GitHub Repo →
          </a>
          {links.pdfUrl ? (
            <a
              href={links.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full border border-purple-400/40 bg-purple-500/15 text-sm font-mono text-purple-200 hover:bg-purple-500/25 transition-colors"
            >
              Read PDF →
            </a>
          ) : null}
          {links.arxivUrl ? (
            <a
              href={links.arxivUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full border border-white/20 bg-white/5 text-sm font-mono text-white/80 hover:bg-white/10 transition-colors"
            >
              arXiv →
            </a>
          ) : null}
        </div>
      </div>
    </StorySection>
  );
}
