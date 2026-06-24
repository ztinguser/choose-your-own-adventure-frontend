import { ProgressDots, ChoiceCard, Card } from '../components/index.js';

export default function ReaderScreen({ node, depth, total, onChoose }) {
  return (
    <div className="qa-reader">
      <div className="qa-reader-head">
        <ProgressDots total={total} value={depth} showCount />
      </div>

      <Card padding="lg" className="qa-node-card">
        <span className="qa-node-kicker">
          <i className="ph-bold ph-book-open" /> 第 {depth} 段
        </span>
        <p className="qa-node-text">{node.content}</p>
      </Card>

      <div className="qa-choose-label">你的选择 · 选一条岔路</div>
      <div className="qa-choices">
        {node.options.map((opt, i) => (
          <ChoiceCard key={opt.node_id || i} index={i} onClick={() => onChoose(opt.node_id)}>
            {opt.text}
          </ChoiceCard>
        ))}
      </div>
    </div>
  );
}
