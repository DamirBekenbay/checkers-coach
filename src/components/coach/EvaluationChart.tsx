"use client";

import {
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type EvaluationChartProps = {
  data: {
    moveNumber: number;
    eval: number;
  }[];
};

function normalizeEval(value: number): number {
  const capped = Math.max(-1200, Math.min(1200, value));
  return capped;
}

export function EvaluationChart({ data }: EvaluationChartProps) {
  if (data.length === 0) {
    return (
      <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm text-slate-400">
        Evaluation chart will appear after analysis.
      </div>
    );
  }

  const chartData = data.map((item) => ({
    ...item,
    eval: normalizeEval(item.eval),
  }));

  return (
    <div className="min-h-56 min-w-0 rounded-2xl border border-white/10 bg-slate-950/60 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Evaluation graph</p>
          <p className="text-xs text-slate-500">
            Positive means Red is better, negative means Black is better.
          </p>
        </div>

        <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-400">
          capped ±1200
        </span>
      </div>

      <div className="h-48 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis
              dataKey="moveNumber"
              stroke="#94a3b8"
              tick={{ fontSize: 12 }}
            />
            <YAxis
              domain={[-1200, 1200]}
              stroke="#94a3b8"
              tick={{ fontSize: 12 }}
              width={48}
            />
            <ReferenceLine y={0} stroke="#64748b" strokeDasharray="4 4" />
            <Tooltip
              contentStyle={{
                background: "#020617",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "12px",
                color: "#fff",
              }}
            />
            <Line
              type="monotone"
              dataKey="eval"
              stroke="#34d399"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
