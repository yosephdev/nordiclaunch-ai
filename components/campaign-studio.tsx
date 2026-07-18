"use client";

import {
  DndContext,
  DragEndEvent,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Command,
  BriefcaseBusiness,
  Globe2,
  GripVertical,
  ImageIcon,
  LayoutGrid,
  LoaderCircle,
  MessageCircle,
  PenLine,
  Plus,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Target,
  WandSparkles,
  X as CloseIcon,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { BrandMark } from "./brand-mark";
import {
  Campaign,
  CampaignPost,
  CampaignRequest,
  defaultBrief,
} from "@/lib/campaign-schema";
import { createDemoCampaign } from "@/lib/demo-campaign";

const weekDays = [
  { offset: 0, day: "MON", date: "20" },
  { offset: 1, day: "TUE", date: "21" },
  { offset: 2, day: "WED", date: "22" },
  { offset: 3, day: "THU", date: "23" },
  { offset: 4, day: "FRI", date: "24" },
  { offset: 5, day: "SAT", date: "25" },
  { offset: 6, day: "SUN", date: "26" },
];

const platformMeta = {
  Instagram: { short: "IG", className: "platform-instagram", icon: ImageIcon },
  LinkedIn: { short: "in", className: "platform-linkedin", icon: BriefcaseBusiness },
  Pinterest: { short: "P", className: "platform-pinterest", icon: Target },
  X: { short: "X", className: "platform-x", icon: CloseIcon },
  Threads: { short: "@", className: "platform-threads", icon: MessageCircle },
} as const;

const progressSteps = [
  "Reading the product signal",
  "Mapping Nordic cultural cues",
  "Adapting five platform narratives",
  "Challenging claims with the critic",
  "Scoring the launch plan",
];

function AppIcon({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <button className="icon-button" aria-label={label} type="button">
      {children}
    </button>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <BrandMark compact />
        <nav aria-label="Primary navigation">
          <button className="sidebar-button active" title="Campaign studio" type="button">
            <WandSparkles size={19} />
          </button>
          <button className="sidebar-button" title="Calendar" type="button">
            <CalendarDays size={19} />
          </button>
          <button className="sidebar-button" title="Analytics" type="button">
            <BarChart3 size={19} />
          </button>
          <button className="sidebar-button" title="Library" type="button">
            <LayoutGrid size={19} />
          </button>
        </nav>
      </div>
      <div className="sidebar-bottom">
        <button className="sidebar-button" title="Help" type="button">
          <CircleHelp size={19} />
        </button>
        <button className="sidebar-avatar" title="Yoseph" type="button">
          Y
        </button>
      </div>
    </aside>
  );
}

function Topbar({ live }: { live: boolean }) {
  return (
    <header className="topbar">
      <BrandMark />
      <div className="topbar-actions">
        <div className={`engine-pill ${live ? "is-live" : ""}`}>
          <span />
          {live ? "GPT-5.6 live" : "Demo engine"}
        </div>
        <button className="search-trigger" type="button">
          <Search size={15} />
          <span>Search</span>
          <kbd><Command size={11} />K</kbd>
        </button>
        <AppIcon label="Settings"><Settings2 size={17} /></AppIcon>
        <button className="workspace-button" type="button">
          <span className="workspace-avatar">NO</span>
          <span>Norrsken Studio</span>
          <ChevronDown size={14} />
        </button>
      </div>
    </header>
  );
}

function BriefPanel({
  brief,
  setBrief,
  onGenerate,
  isLoading,
}: {
  brief: CampaignRequest;
  setBrief: (brief: CampaignRequest) => void;
  onGenerate: () => void;
  isLoading: boolean;
}) {
  function update<K extends keyof CampaignRequest>(key: K, value: CampaignRequest[K]) {
    setBrief({ ...brief, [key]: value });
  }

  return (
    <section className="brief-panel" aria-labelledby="brief-title">
      <div className="eyebrow"><Sparkles size={14} /> NEW CAMPAIGN</div>
      <h1 id="brief-title">What are we<br />launching?</h1>
      <p className="brief-intro">
        Give the campaign agent enough truth to find the story. It will challenge the rest.
      </p>

      <div className="field-grid">
        <label className="field">
          <span>Product name</span>
          <input value={brief.productName} onChange={(event) => update("productName", event.target.value)} />
        </label>
        <label className="field">
          <span>Product URL <small>optional</small></span>
          <input value={brief.productUrl} onChange={(event) => update("productUrl", event.target.value)} />
        </label>
        <label className="field span-2">
          <span>Product truth</span>
          <textarea
            rows={4}
            value={brief.productSummary}
            onChange={(event) => update("productSummary", event.target.value)}
          />
          <small className="field-hint">Facts beat adjectives. The agent will flag claims it cannot defend.</small>
        </label>
        <label className="field span-2">
          <span>Who should care?</span>
          <input value={brief.audience} onChange={(event) => update("audience", event.target.value)} />
        </label>
        <label className="field">
          <span>Primary market</span>
          <select value={brief.primaryMarket} onChange={(event) => update("primaryMarket", event.target.value as CampaignRequest["primaryMarket"])}>
            <option>Sweden</option><option>Denmark</option><option>Norway</option>
          </select>
        </label>
        <label className="field">
          <span>Objective</span>
          <select value={brief.objective} onChange={(event) => update("objective", event.target.value as CampaignRequest["objective"])}>
            <option>Launch</option><option>Awareness</option><option>Conversion</option><option>Waitlist</option>
          </select>
        </label>
      </div>

      <div className="tone-row" aria-label="Tone">
        <span>Tone</span>
        {(["Warm", "Bold", "Minimal", "Expert"] as const).map((tone) => (
          <button
            className={brief.tone === tone ? "selected" : ""}
            key={tone}
            onClick={() => update("tone", tone)}
            type="button"
          >
            {tone}
          </button>
        ))}
      </div>

      <button className="generate-button" onClick={onGenerate} disabled={isLoading} type="button">
        {isLoading ? <LoaderCircle className="spin" size={18} /> : <Sparkles size={18} />}
        {isLoading ? "Building the launch…" : "Build my Nordic launch"}
        {!isLoading && <ArrowRight size={17} />}
      </button>
      <p className="powered-note"><Zap size={12} /> Strategy, adaptation and critic powered by GPT-5.6</p>
    </section>
  );
}

function AgentLoading({ step }: { step: number }) {
  return (
    <section className="loading-canvas" aria-live="polite">
      <div className="aurora-loader"><span /><span /><span /></div>
      <div className="loading-copy">
        <p>CAMPAIGN AGENT</p>
        <h2>{progressSteps[step]}</h2>
        <div className="progress-track"><span style={{ width: `${(step + 1) * 20}%` }} /></div>
        <div className="loading-steps">
          {progressSteps.map((label, index) => (
            <span className={index < step ? "done" : index === step ? "current" : ""} key={label}>
              {index < step ? <Check size={12} /> : <i />}{label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScoreRing({ value, label }: { value: number; label: string }) {
  return (
    <div className="score-item">
      <div className="score-ring" style={{ "--score": `${value * 3.6}deg` } as React.CSSProperties}>
        <span>{value}</span>
      </div>
      <span>{label}</span>
    </div>
  );
}

function IntelligencePanel({ campaign }: { campaign: Campaign }) {
  const [marketIndex, setMarketIndex] = useState(0);
  const market = campaign.markets[marketIndex];

  return (
    <section className="intelligence-grid">
      <article className="strategy-card large-card">
        <div className="card-kicker"><Target size={14} /> CAMPAIGN STRATEGY</div>
        <h2>{campaign.campaignName}</h2>
        <p className="strategy-lead">{campaign.oneLineStrategy}</p>
        <div className="insight-block">
          <span>AUDIENCE TRUTH</span>
          <p>{campaign.audienceInsight}</p>
        </div>
        <div className="tag-groups">
          <div>
            <span>VOICE</span>
            <div>{campaign.brandVoice.map((voice) => <b key={voice}>{voice}</b>)}</div>
          </div>
          <div>
            <span>NORDIC SIGNALS</span>
            <div>{campaign.nordicSignals.map((signal) => <b key={signal}>{signal}</b>)}</div>
          </div>
        </div>
      </article>

      <article className="market-card">
        <div className="card-kicker"><Globe2 size={14} /> MARKET ADAPTATION</div>
        <div className="market-tabs">
          {campaign.markets.map((item, index) => (
            <button className={index === marketIndex ? "active" : ""} onClick={() => setMarketIndex(index)} key={item.market} type="button">
              {item.locale.split("-")[1]}
            </button>
          ))}
        </div>
        <div className="market-quote">“{market.adaptedTagline}”</div>
        <p>{market.culturalNote}</p>
        <button className="text-button" type="button">Compare all markets <ArrowRight size={14} /></button>
      </article>

      <article className="critic-card">
        <div className="card-kicker"><ShieldCheck size={14} /> CRITIC PASS</div>
        <div className="scores">
          <ScoreRing value={campaign.evaluator.culturalFit} label="Cultural fit" />
          <ScoreRing value={campaign.evaluator.platformFit} label="Platform fit" />
          <ScoreRing value={campaign.evaluator.claimSafety} label="Claim safety" />
        </div>
        <p>{campaign.evaluator.summary}</p>
      </article>

      <article className="risk-card">
        <div className="card-kicker"><AlertTriangle size={14} /> CLAIM WATCH</div>
        {campaign.risks.map((risk) => (
          <div className="risk-row" key={risk.label}>
            <span className={`risk-dot ${risk.level}`} />
            <div><strong>{risk.label}</strong><p>{risk.explanation}</p></div>
          </div>
        ))}
      </article>
    </section>
  );
}

function PlatformBadge({ platform }: { platform: CampaignPost["platform"] }) {
  const meta = platformMeta[platform];
  const Icon = meta.icon;
  return <span className={`platform-badge ${meta.className}`}><Icon size={13} />{platform}</span>;
}

function PostDrawer({ post, onClose }: { post: CampaignPost; onClose: () => void }) {
  return (
    <div className="drawer-backdrop" onMouseDown={onClose} role="presentation">
      <aside className="post-drawer" onMouseDown={(event) => event.stopPropagation()} aria-label={`${post.platform} post details`}>
        <div className="drawer-header">
          <PlatformBadge platform={post.platform} />
          <button onClick={onClose} aria-label="Close" type="button"><CloseIcon size={18} /></button>
        </div>
        <div className="drawer-score"><span>AGENT SCORE</span><strong>{post.score}<small>/100</small></strong></div>
        <h2>{post.hook}</h2>
        <p className="drawer-caption">{post.caption}</p>
        <div className="hashtag-row">{post.hashtags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="drawer-section">
          <span>WHY THIS WORKS HERE</span><p>{post.rationale}</p>
        </div>
        <div className="drawer-section visual-direction">
          <span>VISUAL DIRECTION</span><p>{post.visualDirection}</p>
        </div>
        <div className="drawer-actions">
          <button className="secondary-button" type="button"><PenLine size={15} /> Edit copy</button>
          <button className="primary-small" type="button"><Check size={15} /> Approve post</button>
        </div>
      </aside>
    </div>
  );
}

function DraggablePost({ post, onSelect }: { post: CampaignPost; onSelect: () => void }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: post.id });
  const meta = platformMeta[post.platform];
  return (
    <button
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform) }}
      className={`calendar-post ${meta.className} ${isDragging ? "dragging" : ""}`}
      onClick={onSelect}
      type="button"
    >
      <span className="drag-handle" {...listeners} {...attributes} onClick={(event) => event.stopPropagation()}>
        <GripVertical size={13} />
      </span>
      <span className="calendar-post-platform">{meta.short}</span>
      <span className="calendar-post-copy"><strong>{post.time}</strong>{post.hook}</span>
      {post.status === "Review" && <i className="review-dot" title="Needs review" />}
    </button>
  );
}

function CalendarDay({
  day,
  posts,
  onSelect,
}: {
  day: typeof weekDays[number];
  posts: CampaignPost[];
  onSelect: (post: CampaignPost) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: `day-${day.offset}` });
  return (
    <div ref={setNodeRef} className={`calendar-day ${isOver ? "is-over" : ""}`}>
      <div className="day-heading"><span>{day.day}</span><strong>{day.date}</strong></div>
      <div className="day-posts">
        {posts.map((post) => <DraggablePost key={post.id} post={post} onSelect={() => onSelect(post)} />)}
      </div>
      <button className="day-add" aria-label={`Add post on ${day.day}`} type="button"><Plus size={14} /></button>
    </div>
  );
}

function CalendarPanel({ campaign, setCampaign }: { campaign: Campaign; setCampaign: (campaign: Campaign) => void }) {
  const [selectedPost, setSelectedPost] = useState<CampaignPost | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  function handleDragEnd(event: DragEndEvent) {
    if (!event.over) return;
    const match = String(event.over.id).match(/^day-(\d)$/);
    if (!match) return;
    const dayOffset = Number(match[1]);
    setCampaign({
      ...campaign,
      posts: campaign.posts.map((post) => post.id === event.active.id ? { ...post, dayOffset } : post),
    });
  }

  return (
    <section className="calendar-section" aria-labelledby="calendar-title">
      <div className="section-heading-row">
        <div><div className="card-kicker"><CalendarDays size={14} /> LAUNCH CALENDAR</div><h2 id="calendar-title">One story. Five native expressions.</h2></div>
        <div className="calendar-actions">
          <button className="secondary-button" type="button"><ChevronLeft size={15} /></button>
          <button className="week-label" type="button">20–26 July 2026</button>
          <button className="secondary-button" type="button"><ChevronRight size={15} /></button>
          <button className="primary-small" type="button"><Send size={15} /> Approve campaign</button>
        </div>
      </div>
      <div className="calendar-legend">
        <span><i className="ready-indicator" /> {campaign.posts.filter((post) => post.status === "Ready").length} ready</span>
        <span><i className="review-indicator" /> {campaign.posts.filter((post) => post.status === "Review").length} needs review</span>
        <span className="drag-note"><GripVertical size={13} /> Drag to reschedule</span>
      </div>
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="calendar-grid">
          {weekDays.map((day) => (
            <CalendarDay
              day={day}
              key={day.offset}
              posts={campaign.posts.filter((post) => post.dayOffset === day.offset)}
              onSelect={setSelectedPost}
            />
          ))}
        </div>
      </DndContext>
      {selectedPost && <PostDrawer post={selectedPost} onClose={() => setSelectedPost(null)} />}
    </section>
  );
}

function CampaignWorkspace({ campaign, setCampaign, onReset }: { campaign: Campaign; setCampaign: (campaign: Campaign) => void; onReset: () => void }) {
  return (
    <main className="campaign-workspace">
      <div className="workspace-hero">
        <div>
          <span className="success-label"><Check size={13} /> CAMPAIGN READY</span>
          <h1>Your launch found its Nordic voice.</h1>
          <p>The agent separated product truth from campaign noise, then rebuilt the story for each platform.</p>
        </div>
        <button className="secondary-button" onClick={onReset} type="button"><Plus size={15} /> New campaign</button>
      </div>
      <IntelligencePanel campaign={campaign} />
      <CalendarPanel campaign={campaign} setCampaign={setCampaign} />
    </main>
  );
}

export function CampaignStudio() {
  const [brief, setBrief] = useState<CampaignRequest>(defaultBrief);
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(false);
  const [progressStep, setProgressStep] = useState(0);
  const [isLive, setIsLive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("nordiclaunch-campaign");
    if (saved) {
      try { setCampaign(JSON.parse(saved)); } catch { window.localStorage.removeItem("nordiclaunch-campaign"); }
    }
  }, []);

  useEffect(() => {
    if (campaign) window.localStorage.setItem("nordiclaunch-campaign", JSON.stringify(campaign));
  }, [campaign]);

  useEffect(() => {
    if (!loading) return;
    const timer = window.setInterval(() => setProgressStep((step) => Math.min(step + 1, 4)), 750);
    return () => window.clearInterval(timer);
  }, [loading]);

  async function generate() {
    setLoading(true);
    setProgressStep(0);
    setError(null);
    try {
      const response = await fetch("/api/campaign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(brief),
      });
      if (!response.ok) throw new Error("The campaign agent could not complete this run.");
      const payload = await response.json();
      setCampaign(payload.campaign);
      setIsLive(payload.engine === "gpt-5.6");
    } catch (caught) {
      setCampaign(createDemoCampaign(brief));
      setIsLive(false);
      setError(caught instanceof Error ? caught.message : "Live generation unavailable; loaded the demo campaign.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setCampaign(null);
    setError(null);
    window.localStorage.removeItem("nordiclaunch-campaign");
  }

  const stage = useMemo(() => campaign ? "campaign" : loading ? "loading" : "brief", [campaign, loading]);

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-main">
        <Topbar live={isLive} />
        {error && <div className="error-banner"><AlertTriangle size={15} /> {error}</div>}
        {stage === "campaign" && campaign ? (
          <CampaignWorkspace campaign={campaign} setCampaign={setCampaign} onReset={reset} />
        ) : (
          <div className="create-layout">
            <BriefPanel brief={brief} setBrief={setBrief} onGenerate={generate} isLoading={loading} />
            {loading ? <AgentLoading step={progressStep} /> : <PreviewCanvas />}
          </div>
        )}
      </div>
    </div>
  );
}

function PreviewCanvas() {
  return (
    <section className="preview-canvas">
      <div className="preview-orbit orbit-one"><span>SE</span></div>
      <div className="preview-orbit orbit-two"><span>DK</span></div>
      <div className="preview-orbit orbit-three"><span>NO</span></div>
      <div className="preview-core">
        <div className="core-icon"><Sparkles size={26} /></div>
        <p>ONE PRODUCT TRUTH</p>
        <h2>Three markets.<br />Five native stories.</h2>
        <span>Strategy · Culture · Claims · Calendar</span>
      </div>
      <div className="floating-card floating-one"><ImageIcon size={16} /><span>Visual ritual</span></div>
      <div className="floating-card floating-two"><BriefcaseBusiness size={16} /><span>Founder story</span></div>
      <div className="floating-card floating-three"><ShieldCheck size={16} /><span>Claim checked</span></div>
      <p className="preview-caption">Nordic intelligence, before generation.</p>
    </section>
  );
}
