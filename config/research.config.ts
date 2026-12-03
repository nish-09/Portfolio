export interface ResearchCoAuthor {
  name: string;
  github?: string;
  role?: string;
}

export interface ResearchResultRow {
  setup: string;
  dataset: string;
  metric: string;
  value: string;
}

export interface ResearchConfig {
  title: string;
  shortTitle: string;
  status: string;
  abstract: string;
  novelContributions: Array<{
    title: string;
    detail: string;
  }>;
  evaluationSetup: {
    dataset: string;
    baselines: string[];
    metrics: string[];
    pendingNotice: string;
  };
  results: ResearchResultRow[];
  coAuthors: ResearchCoAuthor[];
  links: {
    githubUrl: string;
    pdfUrl?: string;
    arxivUrl?: string;
  };
}

/**
 * Editable research configuration for ARGMT.
 * Flip `FEATURE_FLAGS.showResearch` to `true` in `config/site.config.ts`
 * once co-authors, links, and revised experiment numbers are verified.
 */
export const RESEARCH_CONFIG: ResearchConfig = {
  title:
    'ARGMT: Adaptive Memory Routing with Relevance Guided Attention for Efficient Long Context Transformers',
  shortTitle: 'ARGMT',
  status: 'Preprint / under revision',
  abstract:
    'Standard retrieval-augmented and long-context pipelines apply fixed top-k lookups regardless of query complexity, injecting noisy chunks on simple turns and missing multi-turn dependencies on complex ones. ARGMT replaces static retrieval with a query-aware memory router that selectively dispatches between Short-Term conversation history, Long-Term ChromaDB vector memory, or a zero-retrieval fast path. Retrieved candidates are scored by combining semantic similarity, recency decay, feedback-driven importance, and access frequency, then pruned via Maximal Marginal Relevance (MMR). An asynchronous consolidation loop promotes high-utility short-term memories and expires stale entries to keep long-context reasoning accurate and efficient.',
  novelContributions: [
    {
      title: 'Adaptive Memory Routing',
      detail:
        'Classifies query intent, entities, and coreferences to route across Short-Term Memory (STM), Long-Term Memory (LTM), both stores, or skip retrieval via an AdaptiveLogisticRouter.',
    },
    {
      title: 'Relevance-Guided Multi-Factor Scoring',
      detail:
        'Scores candidate memory chunks using weighted semantic similarity, recency, access frequency, and feedback-updated importance before applying MMR diversity re-ranking.',
    },
    {
      title: 'Dynamic Retrieval Depth Control',
      detail:
        'Adjusts candidate pool size (top_k) and injected prompt chunk count (mmr_k) dynamically based on query intent and entity density.',
    },
    {
      title: 'Feedback & Consolidation Engine',
      detail:
        'Extracts implicit Confirm/Correct/Ignore feedback signals from responses to update LTM importance weights and periodically consolidates STM into LTM.',
    },
  ],
  evaluationSetup: {
    dataset:
      'HotpotQA (disjoint train split for retrieve-vs-skip labeling where F1_retrieval > F1_no_retrieval; evaluated on held-out validation dev subset)',
    baselines: [
      'Always-retrieve',
      'Never-retrieve',
      'Rule-table router',
      'Majority-class baseline',
      'Adaptive logistic router (τ ∈ {0.3 … 0.8})',
    ],
    metrics: [
      'Retrieval: MRR, NDCG@K, Precision@K, Recall@K, Hit@K',
      'End-to-end QA: Exact Match (EM), Answer Token F1, Faithfulness, Per-stage Latency',
    ],
    pendingNotice:
      'TODO: Add final benchmark numbers in config/research.config.ts once revised HotpotQA experiments complete.',
  },
  results: [],
  coAuthors: [
    { name: 'Nishit Parikh', github: 'https://github.com/nish-09' },
    { name: 'Satyam Pandey', github: 'https://github.com/SatyamPandey-07' },
    // TODO: Add any additional co-authors not listed in GitHub contributors.
  ],
  links: {
    githubUrl: 'https://github.com/nish-09/ARGMT',
    // TODO: Add PDF and arXiv URLs when published/uploaded.
    pdfUrl: undefined,
    arxivUrl: undefined,
  },
};
