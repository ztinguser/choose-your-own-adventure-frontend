import { useState, useEffect, useCallback } from 'react';
import { Badge, IconButton } from './components/index.js';
import HomeScreen from './screens/HomeScreen.jsx';
import GeneratingScreen from './screens/GeneratingScreen.jsx';
import ReaderScreen from './screens/ReaderScreen.jsx';
import EndingScreen from './screens/EndingScreen.jsx';
import { createStory, getJob, getStory } from './api/client.js';
import './App.css';

export default function App() {
  const [screen, setScreen] = useState('home');
  const [theme, setTheme] = useState('');
  const [jobId, setJobId] = useState(null);
  const [storyId, setStoryId] = useState(null);
  const [storyTitle, setStoryTitle] = useState('');
  const [allNodes, setAllNodes] = useState({});
  const [rootNodeId, setRootNodeId] = useState(null);
  const [path, setPath] = useState([]);
  const [error, setError] = useState(null);

  // ---- generate: call create API, switch to generating ----
  async function handleGenerate(t) {
    setTheme(t);
    setError(null);
    try {
      const job = await createStory(t);
      setJobId(job.job_id);
      setScreen('generating');
    } catch (e) {
      setError('呀，魔法卡住了，再试一次好吗？');
      console.error(e);
    }
  }

  // ---- poll job status ----
  useEffect(() => {
    if (screen !== 'generating' || !jobId) return;

    let cancelled = false;
    async function poll() {
      try {
        const job = await getJob(jobId);
        if (cancelled) return;

        if (job.status === 'completed' && job.story_id) {
          const story = await getStory(job.story_id);
          if (cancelled) return;
          setStoryId(job.story_id);
          setStoryTitle(story.title);
          setAllNodes(story.all_nodes);
          const rootId = story.root_node.id;
          setRootNodeId(rootId);
          setPath([rootId]);
          setScreen('reading');
        } else if (job.status === 'failed') {
          setError('呀，故事编织失败了……再试一次好吗？');
          setScreen('home');
        }
        // pending / processing → keep polling
      } catch (e) {
        if (!cancelled) {
          console.error(e);
        }
      }
    }

    poll(); // first call immediately
    const t = setInterval(poll, 2000);
    return () => { cancelled = true; clearInterval(t); };
  }, [screen, jobId]);

  // ---- choice: push next node onto path ----
  const handleChoose = useCallback((nextNodeId) => {
    setPath((p) => [...p, nextNodeId]);
  }, []);

  // ---- check if current node is ending ----
  const currentNodeId = path.length > 0 ? path[path.length - 1] : null;
  const currentNode = currentNodeId ? allNodes[currentNodeId] : null;

  useEffect(() => {
    if (screen === 'reading' && currentNode?.is_ending) {
      setScreen('ending');
    }
  }, [screen, currentNode]);

  // ---- restart from root ----
  function handleRestart() {
    setPath([rootNodeId]);
    setScreen('reading');
  }

  // ---- new adventure ----
  function handleNew() {
    setScreen('home');
    setTheme('');
    setJobId(null);
    setStoryId(null);
    setStoryTitle('');
    setAllNodes({});
    setRootNodeId(null);
    setPath([]);
    setError(null);
  }

  // ---- header elements ----
  const showHeaderActions = screen === 'reading' || screen === 'ending';
  const depthBadge = (showHeaderActions && theme) ? (
    <Badge tone="neutral" icon={<i className="ph-bold ph-tree-structure" />}>{theme}</Badge>
  ) : null;

  // ---- render ----
  let body;
  if (screen === 'home') {
    body = (
      <>
        {error && (
          <div style={{ textAlign: 'center', padding: '16px', color: 'var(--danger)', fontWeight: 600 }}>
            {error}
          </div>
        )}
        <HomeScreen onGenerate={handleGenerate} />
      </>
    );
  } else if (screen === 'generating') {
    body = <GeneratingScreen theme={theme} />;
  } else if (screen === 'ending' && currentNode) {
    body = (
      <EndingScreen
        node={currentNode}
        onRetry={handleRestart}
        onNew={handleNew}
      />
    );
  } else if ((screen === 'reading' || screen === 'ending') && currentNode) {
    body = (
      <ReaderScreen
        node={currentNode}
        depth={path.length}
        total={5}
        onChoose={handleChoose}
      />
    );
  }

  return (
    <div className="qa-shell">
      <header className="qa-bar">
        <div className="qa-brand">
          <img src="/assets/logomark.svg" alt="" className="qa-logo" />
          <span className="qa-word">奇遇</span>
          <span className="qa-word-en">Qiyu</span>
        </div>
        <div className="qa-bar-right">
          {depthBadge}
          {showHeaderActions && (
            <IconButton
              variant="outline"
              size="md"
              label="重新开始"
              icon={<i className="ph-bold ph-arrow-counter-clockwise" />}
              onClick={handleRestart}
            />
          )}
        </div>
      </header>
      <main className="qa-main">
        {body}
      </main>
    </div>
  );
}
