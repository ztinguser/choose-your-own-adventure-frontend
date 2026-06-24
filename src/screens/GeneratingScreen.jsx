import { useState, useEffect } from 'react';
import { Spinner, Card, Badge } from '../components/index.js';

const STAGES = [
  '正在召集故事里的角色……',
  '正在铺设一条条岔路……',
  '正在藏好每一个结局……',
];

export default function GeneratingScreen({ theme }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setStage((s) => (s + 1) % STAGES.length), 1600);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="qa-generating">
      <Card padding="lg" soft="brand" className="qa-gen-card">
        <Badge tone="brand" dot>处理中 · processing</Badge>
        <Spinner variant="spark" size="lg" />
        <h2 className="qa-gen-title">正在为你编织奇遇……</h2>
        <p className="qa-gen-theme">「{theme}」</p>
        <p className="qa-gen-stage" key={stage}>{STAGES[stage]}</p>
      </Card>
    </div>
  );
}
