import { EndingBanner, Button, Card } from '../components/index.js';

export default function EndingScreen({ node, onRetry, onNew }) {
  const won = !!node.is_winning_ending;

  return (
    <div className="qa-ending">
      <Card padding="lg" className="qa-ending-node">
        <span className="qa-node-kicker">
          <i className="ph-bold ph-book-open" /> 故事的最后
        </span>
        <p className="qa-node-text">{node.content}</p>
      </Card>

      <EndingBanner
        won={won}
        actions={
          <>
            <Button
              variant="secondary"
              iconLeft={<i className="ph-bold ph-arrow-counter-clockwise" />}
              onClick={onRetry}
            >
              换条路再试
            </Button>
            <Button
              iconLeft={<i className="ph-fill ph-sparkle" />}
              onClick={onNew}
            >
              新的奇遇
            </Button>
          </>
        }
      >
        {won
          ? '你带着满口袋的星光走出洞穴，传说从此多了一段关于你的故事。'
          : '故事在这里停下了——别担心，换一条岔路，也许藏着完全不同的风景。'}
      </EndingBanner>
    </div>
  );
}
