import { useState } from 'react';
import { Textarea, Chip, Button, Card } from '../components/index.js';

const THEMES = [
  { key: '海盗寻宝', icon: 'ph-skull', label: '海盗寻宝' },
  { key: '太空迷航', icon: 'ph-rocket', label: '太空迷航' },
  { key: '魔法森林', icon: 'ph-tree', label: '魔法森林' },
  { key: '糖果城堡', icon: 'ph-castle-turret', label: '糖果城堡' },
  { key: '深海奇缘', icon: 'ph-anchor', label: '深海奇缘' },
];

export default function HomeScreen({ onGenerate }) {
  const [theme, setTheme] = useState('海盗寻宝');

  return (
    <div className="qa-home">
      <div className="qa-hero">
        <img src="/assets/mascot-spark.svg" alt="" className="qa-mascot" />
        <h1 className="qa-title">今天想冒险去哪儿？</h1>
        <p className="qa-sub">写下一个主题，我们一起把它编织成一段属于你的奇遇。</p>
      </div>

      <Card padding="lg" className="qa-prompt-card">
        <Textarea
          label="描述你的冒险"
          maxLength={120}
          rows={3}
          value={theme}
          onChange={(e) => setTheme(e.target.value)}
          placeholder="例如：一座漂浮在云端的糖果城堡，住着会说话的小猫……"
        />

        <div className="qa-chip-label">试试这些主题</div>
        <div className="qa-chips">
          {THEMES.map((t) => (
            <Chip
              key={t.key}
              icon={<i className={`ph-bold ${t.icon}`} />}
              selected={theme === t.key}
              onClick={() => setTheme(t.key)}
            >
              {t.label}
            </Chip>
          ))}
        </div>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          iconLeft={<i className="ph-fill ph-sparkle" />}
          disabled={!theme.trim()}
          onClick={() => onGenerate(theme.trim())}
        >
          开始编织故事
        </Button>
      </Card>

      <p className="qa-foot-note">✨ 每段奇遇都不一样，岔路通向不同的结局。</p>
    </div>
  );
}
