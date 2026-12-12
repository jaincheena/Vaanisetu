import React from 'react'

const CONFIG = {
  green: { label: 'High Confidence', icon: '\u2705' },
  amber: { label: 'Review Needed', icon: '\u26A0\uFE0F' },
  red: { label: 'Low Confidence', icon: '\u274C' },
}

export default function ConfidenceBadge({ level, score }) {
  if (!level || !CONFIG[level]) return null

  const cfg = CONFIG[level]

  const validScore =
    typeof score === 'number' &&
    Number.isFinite(score) &&
    score >= 0 &&
    score <= 1

  return (
    <span className={`badge ${level}`}>
      {cfg.icon} {cfg.label}
      {validScore && ` (${(score * 100).toFixed(0)}%)`}
    </span>
  )
}
