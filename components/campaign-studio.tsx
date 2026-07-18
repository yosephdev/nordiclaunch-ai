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
  Keyboard,
  LayoutGrid,
  LifeBuoy,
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
  UserRound,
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
import {
  addManualCampaignPost,
  approveCampaignPost,
  approveEntireCampaign,
  type ManualPostInput,
  updateCampaignPost,
} from "@/lib/campaign-actions";

type WeekDay = { offset: number; day: string; date: string };

const dayNames = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function buildWeekDays(weekIndex: number): WeekDay[] {
  return Array.from({ length: 7 }, (_, index) => {
    const offset = weekIndex * 7 + index;
    const date = new Date(Date.UTC(2026, 6, 20 + offset));
    return { offset, day: dayNames[date.getUTCDay()], date: String(date.getUTCDate()) };
  });
}

function formatWeekLabel(weekIndex: number) {
  const first = new Date(Date.UTC(2026, 6, 20 + weekIndex * 7));
  const last = new Date(Date.UTC(2026, 6, 26 + weekIndex * 7));
  const firstMonth = monthNames[first.getUTCMonth()];
  const lastMonth = monthNames[last.getUTCMonth()];
  return firstMonth === lastMonth
    ? `${first.getUTCDate()}–${last.getUTCDate()} ${lastMonth} 2026`
    : `${first.getUTCDate()} ${firstMonth}–${last.getUTCDate()} ${lastMonth} 2026`;
}

const weekDays = buildWeekDays(0);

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

type DashboardView = "studio" | "calendar" | "analytics" | "library";
type OverlayPanel = "command" | "help" | "settings" | "workspace" | null;

type ErrorNotice = {
  message: string;
  action?: { label: string; href: string };
};

function AppIcon({ children, label, onClick }: { children: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button className="icon-button" aria-label={label} onClick={onClick} type="button">
      {children}
    </button>
  );
}

function Sidebar({ view, onNavigate, onOpen }: { view: DashboardView; onNavigate: (view: DashboardView) => void; onOpen: (panel: Exclude<OverlayPanel, null>) => void }) {
  const items = [
    { id: "studio", label: "Campaign studio", icon: WandSparkles },
    { id: "calendar", label: "Calendar", icon: CalendarDays },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "library", label: "Content library", icon: LayoutGrid },
  ] as const;

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <BrandMark compact />
        <nav aria-label="Primary navigation">
          {items.map(({ id, label, icon: Icon }) => (
            <button
              aria-current={view === id ? "page" : undefined}
              aria-label={label}
              className={`sidebar-button ${view === id ? "active" : ""}`}
              data-view={id}
              key={id}
              onClick={() => onNavigate(id)}
              title={label}
              type="button"
            >
              <Icon size={19} />
            </button>
          ))}
        </nav>
      </div>
      <div className="sidebar-bottom">
        <button aria-label="Help and demo guide" className="sidebar-button" onClick={() => onOpen("help")} title="Help and demo guide" type="button">
          <CircleHelp size={19} />
        </button>
        <button aria-label="Open workspace profile" className="sidebar-avatar" onClick={() => onOpen("workspace")} title="Workspace profile" type="button">
          Y
        </button>
      </div>
    </aside>
  );
}

function Topbar({ live, onOpen }: { live: boolean; onOpen: (panel: Exclude<OverlayPanel, null>) => void }) {
  return (
    <header className="topbar">
      <BrandMark />
      <div className="topbar-actions">
        <div className={`engine-pill ${live ? "is-live" : ""}`}>
          <span />
          {live ? "GPT-5.6 live" : "Demo engine"}
        </div>
        <button className="search-trigger" onClick={() => onOpen("command")} type="button">
          <Search size={15} />
          <span>Search</span>
          <kbd><Command size={11} />K</kbd>
        </button>
        <AppIcon label="Settings" onClick={() => onOpen("settings")}><Settings2 size={17} /></AppIcon>
        <button className="workspace-button" onClick={() => onOpen("workspace")} type="button">
          <span className="workspace-avatar">NO</span>
          <span>Norrsken Studio</span>
          <ChevronDown size={14} />
        </button>
      </div>
    </header>
  );
}

const commandItems: Array<{ id: DashboardView; label: string; description: string; icon: typeof WandSparkles }> = [
  { id: "studio", label: "Campaign studio", description: "Create or review a launch", icon: WandSparkles },
  { id: "calendar", label: "Launch calendar", description: "Schedule every platform story", icon: CalendarDays },
  { id: "analytics", label: "Campaign intelligence", description: "Inspect strategy, culture and risk", icon: BarChart3 },
  { id: "library", label: "Content library", description: "Review every generated asset", icon: LayoutGrid },
];

function AppOverlay({ panel, live, onClose, onNavigate, onNewCampaign }: { panel: Exclude<OverlayPanel, null>; live: boolean; onClose: () => void; onNavigate: (view: DashboardView) => void; onNewCampaign: () => void }) {
  function go(view: DashboardView) { onNavigate(view); onClose(); }
  function newCampaign() { onNewCampaign(); onClose(); }
  return (
    <div className="app-overlay" onMouseDown={onClose} role="presentation">
      <section className={`app-dialog dialog-${panel}`} aria-label={`${panel} panel`} aria-modal="true" onMouseDown={(event) => event.stopPropagation()} role="dialog">
        <div className="dialog-topline"><BrandMark /><button aria-label="Close panel" onClick={onClose} type="button"><CloseIcon size={17} /></button></div>
        {panel === "command" && <><div className="dialog-heading"><Keyboard size={17} /><div><span>QUICK NAVIGATION</span><h2>Go anywhere.</h2></div></div><div className="command-list">{commandItems.map(({ id, label, description, icon: Icon }) => <button key={id} onClick={() => go(id)} type="button"><i><Icon size={17} /></i><span><strong>{label}</strong><small>{description}</small></span><ArrowRight size={15} /></button>)}</div><p className="dialog-footnote"><kbd><Command size={11} />K</kbd> opens this menu from anywhere.</p></>}
        {panel === "help" && <><div className="dialog-heading"><LifeBuoy size={17} /><div><span>90-SECOND DEMO</span><h2>Show the judgment, not just the copy.</h2></div></div><ol className="demo-steps"><li><b>1</b><span><strong>Start with product truth</strong><small>Change the seeded brief, choose a market, then build the launch.</small></span></li><li><b>2</b><span><strong>Inspect the critic pass</strong><small>Open Campaign intelligence to show cultural fit and claim safety.</small></span></li><li><b>3</b><span><strong>Open and reschedule a post</strong><small>Use the calendar to reveal rationale, visual direction and human review.</small></span></li></ol><div className="quota-callout"><AlertTriangle size={16} /><span><strong>Live agent unavailable?</strong> A 429 means the key was accepted but the API project needs billing or credits. Demo mode remains fully usable.</span></div><button className="primary-small dialog-primary" onClick={() => go("studio")} type="button"><Sparkles size={15} /> Start the demo</button></>}
        {panel === "settings" && <><div className="dialog-heading"><Settings2 size={17} /><div><span>CAMPAIGN ENGINE</span><h2>Transparent by design.</h2></div></div><div className="settings-grid"><div><span>Current engine</span><strong><i className={live ? "status-live" : "status-demo"} />{live ? "GPT-5.6 live" : "Deterministic demo"}</strong></div><div><span>Model target</span><strong>GPT-5.6</strong></div><div><span>Data retention</span><strong>API store: false</strong></div><div><span>Output contract</span><strong>Strict structured JSON</strong></div></div><a className="external-setting" href="https://platform.openai.com/settings/organization/billing/overview" rel="noreferrer" target="_blank">Open API billing <ArrowRight size={14} /></a></>}
        {panel === "workspace" && <><div className="workspace-profile"><span className="profile-avatar">NO</span><div><span>DEMO WORKSPACE</span><h2>Norrsken Studio</h2><p>Nordic campaign intelligence · Sweden</p></div></div><div className="workspace-meta"><UserRound size={16} /><span><strong>Yoseph</strong><small>Workspace owner</small></span><b>Owner</b></div><div className="workspace-meta"><ShieldCheck size={16} /><span><strong>Local-first prototype</strong><small>Campaigns are stored in this browser</small></span><b>Private</b></div><button className="secondary-button dialog-primary" onClick={newCampaign} type="button"><Plus size={15} /> New campaign</button></>}
      </section>
    </div>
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
  const [compareOpen, setCompareOpen] = useState(false);
  const market = campaign.markets[marketIndex];

  return (
    <>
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
        <button className="text-button" onClick={() => setCompareOpen(true)} type="button">Compare all markets <ArrowRight size={14} /></button>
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
    {compareOpen && (
      <div className="app-overlay" onMouseDown={() => setCompareOpen(false)} role="presentation">
        <section className="app-dialog market-comparison-dialog" aria-label="Market comparison" aria-modal="true" onMouseDown={(event) => event.stopPropagation()} role="dialog">
          <div className="dialog-topline"><div><span className="card-kicker"><Globe2 size={14} /> MARKET COMPARISON</span></div><button aria-label="Close market comparison" onClick={() => setCompareOpen(false)} type="button"><CloseIcon size={17} /></button></div>
          <div className="comparison-heading"><h2>One truth. Three cultural expressions.</h2><p>Compare the line and strategic adjustment before approving the market direction.</p></div>
          <div className="comparison-grid">{campaign.markets.map((item) => <article key={item.market}><span>{item.locale}</span><h3>{item.market}</h3><blockquote>“{item.adaptedTagline}”</blockquote><p>{item.culturalNote}</p></article>)}</div>
        </section>
      </div>
    )}
    </>
  );
}

function PlatformBadge({ platform }: { platform: CampaignPost["platform"] }) {
  const meta = platformMeta[platform];
  const Icon = meta.icon;
  return <span className={`platform-badge ${meta.className}`}><Icon size={13} />{platform}</span>;
}

function PostDrawer({ post, onClose, onSave, onApprove }: { post: CampaignPost; onClose: () => void; onSave: (post: CampaignPost) => void; onApprove: (postId: string) => void }) {
  const [editing, setEditing] = useState(false);
  const [draftHook, setDraftHook] = useState(post.hook);
  const [draftCaption, setDraftCaption] = useState(post.caption);
  const [notice, setNotice] = useState<string | null>(null);

  function save() {
    if (!draftHook.trim() || !draftCaption.trim()) return;
    onSave({
      ...post,
      hook: draftHook.trim(),
      caption: draftCaption.trim(),
      status: post.status === "Approved" ? "Review" : post.status,
    });
    setEditing(false);
    setNotice("Copy saved. Approved posts return to review after an edit.");
  }

  function approve() {
    onApprove(post.id);
    setNotice("Post approved and ready for the campaign sign-off.");
  }

  return (
    <div className="drawer-backdrop" onMouseDown={onClose} role="presentation">
      <aside className="post-drawer" onMouseDown={(event) => event.stopPropagation()} aria-label={`${post.platform} post details`}>
        <div className="drawer-header">
          <PlatformBadge platform={post.platform} />
          <button onClick={onClose} aria-label="Close" type="button"><CloseIcon size={18} /></button>
        </div>
        <div className="drawer-score"><span>AGENT SCORE</span><strong>{post.score}<small>/100</small></strong></div>
        <span className={`status-chip ${post.status.toLowerCase()}`}>{post.status}</span>
        {editing ? (
          <div className="drawer-edit-form">
            <label><span>Hook</span><input aria-label="Post hook" maxLength={180} onChange={(event) => setDraftHook(event.target.value)} value={draftHook} /></label>
            <label><span>Caption</span><textarea aria-label="Post caption" onChange={(event) => setDraftCaption(event.target.value)} rows={9} value={draftCaption} /></label>
          </div>
        ) : <><h2>{post.hook}</h2><p className="drawer-caption">{post.caption}</p></>}
        <div className="hashtag-row">{post.hashtags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="drawer-section">
          <span>WHY THIS WORKS HERE</span><p>{post.rationale}</p>
        </div>
        <div className="drawer-section visual-direction">
          <span>VISUAL DIRECTION</span><p>{post.visualDirection}</p>
        </div>
        {notice && <p className="drawer-notice" role="status"><Check size={14} /> {notice}</p>}
        <div className="drawer-actions">
          {editing ? <><button className="secondary-button" onClick={() => { setEditing(false); setDraftHook(post.hook); setDraftCaption(post.caption); }} type="button">Cancel</button><button className="primary-small" disabled={!draftHook.trim() || !draftCaption.trim()} onClick={save} type="button"><Check size={15} /> Save changes</button></> : <><button className="secondary-button" onClick={() => { setEditing(true); setNotice(null); }} type="button"><PenLine size={15} /> Edit copy</button><button className="primary-small" disabled={post.status === "Approved"} onClick={approve} type="button"><Check size={15} /> {post.status === "Approved" ? "Approved" : "Approve post"}</button></>}
        </div>
      </aside>
    </div>
  );
}

function NewPostDialog({ dayOffset, onClose, onAdd }: { dayOffset: number; onClose: () => void; onAdd: (input: ManualPostInput) => void }) {
  const [platform, setPlatform] = useState<CampaignPost["platform"]>("Instagram");
  const [time, setTime] = useState("09:00");
  const [hook, setHook] = useState("");
  const [caption, setCaption] = useState("");
  const valid = hook.trim().length >= 4 && caption.trim().length >= 10;

  function submit() {
    if (!valid) return;
    onAdd({ platform, dayOffset, time, hook: hook.trim(), caption: caption.trim() });
  }

  return (
    <div className="app-overlay" onMouseDown={onClose} role="presentation">
      <section className="app-dialog post-composer" aria-label="Add a post" aria-modal="true" onMouseDown={(event) => event.stopPropagation()} role="dialog">
        <div className="dialog-topline"><div className="card-kicker"><Plus size={14} /> ADD CALENDAR POST</div><button aria-label="Close post composer" onClick={onClose} type="button"><CloseIcon size={17} /></button></div>
        <div className="comparison-heading"><h2>Fill the gap in the launch story.</h2><p>This manual draft starts in review so a human stays in control.</p></div>
        <div className="composer-grid">
          <label><span>Platform</span><select aria-label="Post platform" onChange={(event) => setPlatform(event.target.value as CampaignPost["platform"])} value={platform}>{Object.keys(platformMeta).map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span>Time</span><input aria-label="Post time" onChange={(event) => setTime(event.target.value)} type="time" value={time} /></label>
          <label className="span-2"><span>Hook</span><input aria-label="New post hook" maxLength={180} onChange={(event) => setHook(event.target.value)} placeholder="What earns the first second?" value={hook} /></label>
          <label className="span-2"><span>Caption</span><textarea aria-label="New post caption" onChange={(event) => setCaption(event.target.value)} placeholder="Write the platform-native story…" rows={7} value={caption} /></label>
        </div>
        <div className="composer-actions"><button className="secondary-button" onClick={onClose} type="button">Cancel</button><button className="primary-small" disabled={!valid} onClick={submit} type="button"><Plus size={15} /> Add to calendar</button></div>
      </section>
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
      {post.status === "Approved" && <i className="approved-dot" title="Approved" />}
    </button>
  );
}

function CalendarDay({
  day,
  posts,
  onSelect,
  onAdd,
  canAdd,
}: {
  day: WeekDay;
  posts: CampaignPost[];
  onSelect: (post: CampaignPost) => void;
  onAdd: (dayOffset: number) => void;
  canAdd: boolean;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: `day-${day.offset}` });
  return (
    <div ref={setNodeRef} className={`calendar-day ${isOver ? "is-over" : ""}`}>
      <div className="day-heading"><span>{day.day}</span><strong>{day.date}</strong></div>
      <div className="day-posts">
        {posts.map((post) => <DraggablePost key={post.id} post={post} onSelect={() => onSelect(post)} />)}
      </div>
      <button className="day-add" aria-label={`Add post on ${day.day}`} disabled={!canAdd} onClick={() => onAdd(day.offset)} title={canAdd ? "Add a post" : "Campaign has reached eight posts"} type="button"><Plus size={14} /></button>
    </div>
  );
}

function CalendarPanel({ campaign, setCampaign }: { campaign: Campaign; setCampaign: (campaign: Campaign) => void }) {
  const [selectedPost, setSelectedPost] = useState<CampaignPost | null>(null);
  const [weekIndex, setWeekIndex] = useState(0);
  const [newPostDay, setNewPostDay] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));
  const visibleDays = buildWeekDays(weekIndex);
  const campaignApproved = campaign.posts.length > 0 && campaign.posts.every((post) => post.status === "Approved");

  function handleDragEnd(event: DragEndEvent) {
    if (!event.over) return;
    const match = String(event.over.id).match(/^day-(\d{1,2})$/);
    if (!match) return;
    const dayOffset = Number(match[1]);
    setCampaign({
      ...campaign,
      posts: campaign.posts.map((post) => post.id === event.active.id ? { ...post, dayOffset } : post),
    });
  }

  function savePost(nextPost: CampaignPost) {
    setCampaign(updateCampaignPost(campaign, nextPost));
    setSelectedPost(nextPost);
  }

  function approvePost(postId: string) {
    const nextCampaign = approveCampaignPost(campaign, postId);
    setCampaign(nextCampaign);
    setSelectedPost(nextCampaign.posts.find((post) => post.id === postId) || null);
  }

  function addPost(input: ManualPostInput) {
    setCampaign(addManualCampaignPost(campaign, input));
    setNewPostDay(null);
    setFeedback("Post added in Review status. Open it to refine and approve the copy.");
  }

  function approveAll() {
    setCampaign(approveEntireCampaign(campaign));
    setSelectedPost(null);
    setFeedback("Campaign approved. Every post is now ready for publishing handoff.");
  }

  return (
    <section className="calendar-section" aria-labelledby="calendar-title">
      <div className="section-heading-row">
        <div><div className="card-kicker"><CalendarDays size={14} /> LAUNCH CALENDAR</div><h2 id="calendar-title">One story. Five native expressions.</h2></div>
        <div className="calendar-actions">
          <button aria-label="Previous launch week" className="secondary-button" disabled={weekIndex === 0} onClick={() => setWeekIndex((week) => Math.max(0, week - 1))} type="button"><ChevronLeft size={15} /></button>
          <button className="week-label" onClick={() => setWeekIndex(0)} title="Return to launch week" type="button">{formatWeekLabel(weekIndex)}</button>
          <button aria-label="Next launch week" className="secondary-button" disabled={weekIndex === 1} onClick={() => setWeekIndex((week) => Math.min(1, week + 1))} type="button"><ChevronRight size={15} /></button>
          <button className="primary-small" disabled={campaignApproved} onClick={approveAll} type="button"><Send size={15} /> {campaignApproved ? "Campaign approved" : "Approve campaign"}</button>
        </div>
      </div>
      <div className="calendar-legend">
        <span><i className="ready-indicator" /> {campaign.posts.filter((post) => post.status === "Ready").length} ready</span>
        <span><i className="review-indicator" /> {campaign.posts.filter((post) => post.status === "Review").length} needs review</span>
        <span><i className="approved-indicator" /> {campaign.posts.filter((post) => post.status === "Approved").length} approved</span>
        <span className="drag-note"><GripVertical size={13} /> Drag to reschedule</span>
      </div>
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="calendar-grid">
          {visibleDays.map((day) => (
            <CalendarDay
              day={day}
              key={day.offset}
              posts={campaign.posts.filter((post) => post.dayOffset === day.offset)}
              onSelect={setSelectedPost}
              onAdd={setNewPostDay}
              canAdd={campaign.posts.length < 8}
            />
          ))}
        </div>
      </DndContext>
      {feedback && <div className="calendar-feedback" role="status"><Check size={14} /> <span>{feedback}</span><button aria-label="Dismiss calendar notice" onClick={() => setFeedback(null)} type="button"><CloseIcon size={13} /></button></div>}
      {selectedPost && <PostDrawer post={selectedPost} onApprove={approvePost} onClose={() => setSelectedPost(null)} onSave={savePost} />}
      {newPostDay !== null && <NewPostDialog dayOffset={newPostDay} onAdd={addPost} onClose={() => setNewPostDay(null)} />}
    </section>
  );
}

function ContentLibrary({ campaign, setCampaign }: { campaign: Campaign; setCampaign: (campaign: Campaign) => void }) {
  const [selectedPost, setSelectedPost] = useState<CampaignPost | null>(null);

  function savePost(nextPost: CampaignPost) {
    setCampaign(updateCampaignPost(campaign, nextPost));
    setSelectedPost(nextPost);
  }

  function approvePost(postId: string) {
    const nextCampaign = approveCampaignPost(campaign, postId);
    setCampaign(nextCampaign);
    setSelectedPost(nextCampaign.posts.find((post) => post.id === postId) || null);
  }

  return (
    <section className="library-section" aria-labelledby="library-title">
      <div className="dashboard-view-heading">
        <div className="card-kicker"><LayoutGrid size={14} /> CONTENT LIBRARY</div>
        <h1 id="library-title">Every platform asset, in one place.</h1>
        <p>Open a post to review its copy, rationale, visual direction and approval score.</p>
      </div>
      <div className="library-grid">
        {campaign.posts.map((post) => (
          <button className="library-card" key={post.id} onClick={() => setSelectedPost(post)} type="button">
            <div><PlatformBadge platform={post.platform} /><span className={`status-chip ${post.status.toLowerCase()}`}>{post.status}</span></div>
            <h2>{post.hook}</h2>
            <p>{post.caption}</p>
            <footer><span>{weekDays[post.dayOffset]?.day} · {post.time}</span><strong>{post.score}/100</strong></footer>
          </button>
        ))}
      </div>
      {selectedPost && <PostDrawer post={selectedPost} onApprove={approvePost} onClose={() => setSelectedPost(null)} onSave={savePost} />}
    </section>
  );
}

function EmptyDashboardView({ view, onCreate }: { view: Exclude<DashboardView, "studio">; onCreate: () => void }) {
  const copy = {
    calendar: { icon: CalendarDays, title: "Your launch calendar starts with a campaign.", text: "Build a campaign first, then return here to schedule and review every post." },
    analytics: { icon: BarChart3, title: "No campaign intelligence yet.", text: "Generate a launch to see cultural fit, platform fit and claim-safety scores." },
    library: { icon: LayoutGrid, title: "Your content library is ready for its first launch.", text: "Build a campaign to create five platform-native assets." },
  }[view];
  const Icon = copy.icon;

  return (
    <main className="empty-dashboard-view">
      <div className="empty-view-icon"><Icon size={26} /></div>
      <h1>{copy.title}</h1>
      <p>{copy.text}</p>
      <button className="primary-small" onClick={onCreate} type="button"><Sparkles size={15} /> Create campaign</button>
    </main>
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
  const [error, setError] = useState<ErrorNotice | null>(null);
  const [view, setView] = useState<DashboardView>("studio");
  const [overlay, setOverlay] = useState<OverlayPanel>(null);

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

  useEffect(() => {
    function handleKeyboard(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setOverlay("command"); }
      if (event.key === "Escape") setOverlay(null);
    }
    window.addEventListener("keydown", handleKeyboard);
    return () => window.removeEventListener("keydown", handleKeyboard);
  }, []);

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
      const payload = await response.json();
      if (!response.ok) {
        const failure = new Error(payload.message || "The campaign agent could not complete this run.") as Error & { action?: ErrorNotice["action"] };
        failure.action = payload.action;
        throw failure;
      }
      setCampaign(payload.campaign);
      setIsLive(payload.engine === "gpt-5.6");
      setView("studio");
    } catch (caught) {
      setCampaign(createDemoCampaign(brief));
      setIsLive(false);
      const message = caught instanceof Error ? caught.message : "Live generation unavailable.";
      const action = caught instanceof Error && "action" in caught ? (caught as Error & { action?: ErrorNotice["action"] }).action : undefined;
      setError({ message: `${message} A complete demo campaign was loaded instead.`, action });
      setView("studio");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setCampaign(null);
    setError(null);
    setView("studio");
    window.localStorage.removeItem("nordiclaunch-campaign");
  }

  function navigate(nextView: DashboardView) {
    if (nextView !== "studio" && !campaign) {
      setCampaign(createDemoCampaign(brief));
      setIsLive(false);
      setError({ message: "Sample campaign loaded so you can explore every workspace view. Build your own brief from Campaign studio when you are ready." });
    }
    setView(nextView);
  }

  const stage = useMemo(() => campaign ? "campaign" : loading ? "loading" : "brief", [campaign, loading]);

  let content: React.ReactNode;
  if (campaign && view === "calendar") {
    content = <main className="campaign-workspace dashboard-view"><CalendarPanel campaign={campaign} setCampaign={setCampaign} /></main>;
  } else if (campaign && view === "analytics") {
    content = (
      <main className="campaign-workspace dashboard-view">
        <div className="dashboard-view-heading"><div className="card-kicker"><BarChart3 size={14} /> CAMPAIGN INTELLIGENCE</div><h1>Strategy, adaptation and risk.</h1><p>The reasoning behind your campaign, gathered into one decision view.</p></div>
        <IntelligencePanel campaign={campaign} />
      </main>
    );
  } else if (campaign && view === "library") {
    content = <main className="campaign-workspace dashboard-view"><ContentLibrary campaign={campaign} setCampaign={setCampaign} /></main>;
  } else if (!campaign && view !== "studio") {
    content = <EmptyDashboardView view={view} onCreate={() => setView("studio")} />;
  } else if (stage === "campaign" && campaign) {
    content = <CampaignWorkspace campaign={campaign} setCampaign={setCampaign} onReset={reset} />;
  } else {
    content = (
      <div className="create-layout">
        <BriefPanel brief={brief} setBrief={setBrief} onGenerate={generate} isLoading={loading} />
        {loading ? <AgentLoading step={progressStep} /> : <PreviewCanvas />}
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Sidebar view={view} onNavigate={navigate} onOpen={setOverlay} />
      <div className="app-main">
        <Topbar live={isLive} onOpen={setOverlay} />
        {error && (
          <div className="error-banner" role="status">
            <AlertTriangle size={15} />
            <span>{error.message}</span>
            {error.action && <a href={error.action.href} target="_blank" rel="noreferrer">{error.action.label} <ArrowRight size={13} /></a>}
            <button aria-label="Dismiss notice" onClick={() => setError(null)} type="button"><CloseIcon size={14} /></button>
          </div>
        )}
        {content}
      </div>
      {overlay && <AppOverlay panel={overlay} live={isLive} onClose={() => setOverlay(null)} onNavigate={navigate} onNewCampaign={reset} />}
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
