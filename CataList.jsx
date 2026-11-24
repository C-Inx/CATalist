import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  LayoutDashboard, Users, FolderKanban, CalendarClock, DoorOpen,
  ClipboardList, ClipboardCheck, FileBarChart2, LogOut, Plus, X,
  CheckCircle2, XCircle, AlertTriangle, FlaskConical, Trash2, Pencil,
  ChevronRight, Beaker, Eye, EyeOff, Sun, Moon, Download, Printer,
  FileText, Upload

} from "lucide-react";

const SESSION_KEY = "catalist-session-v1";

const CATALIST_LOGO_URL = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3-WNX4piNd0pm8Md83DH4a0Ji2WbiPnE.png";

const TOKENS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

html, body, #root { margin:0; width:100%; min-height:100%; }
body { min-width:320px; }
.cat-root {
  --ink:#161B2E; --surface:#EEF1F7; --card:#FFFFFF; --primary:#2B3570;
  --primary-dark:#1E2554; --primary-light:#4450A0; --accent:#E8A33D;
  --accent-dark:#B87A1E; --accent-soft:#FCEBD1; --success:#2F9E68;
  --success-soft:#E1F3EA; --danger:#D64545; --danger-soft:#FBE7E7;
  --muted:#5B6478; --border:#DFE3ED;
  font-family:'Inter',sans-serif; color:var(--ink); color-scheme:light; background:linear-gradient(135deg, #eaf3ff 0%, #dfeaf9 100%);
  min-height:100vh; min-height:100dvh; width:100%; height:auto; box-sizing:border-box; overflow-x:hidden;
}
.cat-root *{box-sizing:border-box;}
.cat-app-shell { display:flex; min-height:100vh; min-height:100dvh; width:100%; }
.cat-app-main { flex:1; min-width:0; min-height:100vh; min-height:100dvh; display:flex; flex-direction:column; }
.cat-page-scroll { flex:1; min-width:0; padding:22px 26px; }
.cat-sidebar { width:224px; flex:0 0 224px; min-height:100vh; min-height:100dvh; background:var(--primary-dark); padding:20px 12px; display:flex; flex-direction:column; }
.cat-sidebar-brand { display:flex; align-items:center; gap:9px; padding:6px 10px 22px; }
.cat-sidebar-mark { width:34px; height:34px; border-radius:8px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
  .cat-sidebar-nav { flex:1; }

.cat-topbar { min-height:60px; border-bottom:1px solid var(--border); background:var(--card); display:flex; align-items:center; justify-content:flex-end; padding:0 24px; flex-shrink:0; }
.cat-topbar-actions { display:flex; align-items:center; gap:14px; }
.cat-page-header { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:20px; }
.cat-dashboard-stats { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:14px; margin-bottom:22px; }
.cat-loading-root, .cat-error-root { display:flex; align-items:center; justify-content:center; padding:24px; }
.cat-login-root { display:flex; flex-direction:column; }
.cat-login-screen { position:relative; isolation:isolate; flex:1; min-height:0; display:flex; flex-direction:column; overflow:hidden; background:#071328; }
.cat-login-backdrop { position:absolute; inset:0; z-index:0; overflow:hidden; background:radial-gradient(ellipse at 14% 18%,rgba(39,126,255,.34),transparent 42%),radial-gradient(ellipse at 86% 80%,rgba(255,184,68,.3),transparent 40%),linear-gradient(135deg,#0A1833 0%,#13264A 52%,#17213A 100%); animation:catBackdropPulse 22s ease-in-out infinite alternate; pointer-events:none; }
.cat-login-backdrop::before, .cat-login-backdrop::after { content:""; position:absolute; top:-45%; bottom:-45%; width:34%; border-radius:50%; filter:blur(32px); pointer-events:none; }
.cat-login-backdrop::before { left:-12%; background:linear-gradient(90deg,transparent,rgba(36,127,255,.14) 24%,rgba(76,158,255,.52) 50%,rgba(36,127,255,.14) 76%,transparent); transform:rotate(34deg); animation:catBlueNeonLoop 15s ease-in-out infinite alternate; }
.cat-login-backdrop::after { right:-12%; background:linear-gradient(90deg,transparent,rgba(255,174,53,.12) 24%,rgba(255,197,92,.48) 50%,rgba(255,174,53,.12) 76%,transparent); transform:rotate(-34deg); animation:catGoldNeonLoop 18s ease-in-out infinite alternate; }
.cat-login-content { position:relative; z-index:2; flex:1; min-width:0; display:flex; align-items:center; justify-content:center; padding:28px; overflow-y:auto; }
.cat-welcome-card { width:min(100%,620px); padding:clamp(28px,5vw,52px) 32px; display:flex; flex-direction:column; align-items:center; gap:20px; border:0; border-radius:28px; background:rgba(7,17,38,.52); color:#fff; box-shadow:0 24px 64px rgba(3,9,23,.24); backdrop-filter:blur(22px); -webkit-backdrop-filter:blur(22px); text-align:center; animation:catWelcomeEnter .72s cubic-bezier(.2,.8,.2,1) both; }
.cat-welcome-card.is-exiting { pointer-events:none; animation:catWelcomeExit .42s ease both; }
.cat-welcome-logo { width:96px; height:96px; padding:8px; display:grid; place-items:center; border:1px solid rgba(255,255,255,.28); border-radius:24px; background:rgba(255,255,255,.18); box-shadow:0 12px 32px rgba(0,0,0,.16); backdrop-filter:blur(18px); -webkit-backdrop-filter:blur(18px); }
.cat-welcome-title { margin:0; font-size:clamp(36px,6vw,54px); line-height:1.05; letter-spacing:-.045em; }
.cat-welcome-title span { display:block; margin-bottom:10px; color:#F3B24F; font-family:'Inter',sans-serif; font-size:12px; font-weight:700; letter-spacing:.22em; }
.cat-welcome-copy { max-width:470px; margin:0; color:#DCE5FF; font-size:15px; line-height:1.75; }
.cat-login-card { width:100%; max-width:980px; display:flex; border-radius:28px; overflow:hidden; background:rgba(12,28,58,.18); box-shadow:0 28px 70px rgba(3,9,23,.28); border:0; backdrop-filter:blur(20px); -webkit-backdrop-filter:blur(20px); animation:floatIn .5s ease both; }
.cat-login-promo { flex:1 1 46%; background:rgba(8,20,45,.42); color:#fff; padding:48px 42px; display:flex; flex-direction:column; justify-content:space-between; backdrop-filter:blur(20px); -webkit-backdrop-filter:blur(20px); }
.cat-login-form-panel { flex:1 1 54%; min-width:0; background:rgba(10,22,46,.58); color:#F1F5FF; padding:48px 46px; overflow-y:auto; backdrop-filter:blur(20px); -webkit-backdrop-filter:blur(20px); }
.cat-login-form-panel .cat-label { color:#D5DFF7; }
.cat-login-form-panel > div > p { color:#D5DFF7 !important; }
.cat-login-form-panel .cat-btn-ghost { background:rgba(255,255,255,.1); color:#F1F5FF; border-color:rgba(255,255,255,.24); }
  .cat-login-heading { display:flex; align-items:flex-start; margin-bottom:8px; }
  .cat-theme-toggle { display:inline-flex; align-items:center; justify-content:center; width:38px; height:38px; padding:8px; border:1px solid var(--border); border-radius:999px; background:var(--card); color:var(--ink); cursor:pointer; transition:background .15s ease,border-color .15s ease; }
.cat-theme-toggle:hover { background:var(--surface); }
.cat-theme-toggle:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
.cat-root[data-theme="dark"] {
  --ink:#EEF2FF; --surface:#222A3B; --card:#171E30; --primary:#596BB8;
  --primary-dark:#10172A; --primary-light:#AAB7F1; --accent:#F3B24F;
  --accent-dark:#D89632; --accent-soft:#44351E; --success:#66C99A;
  --success-soft:#19392B; --danger:#FF8585; --danger-soft:#432727;
  --muted:#AAB4CA; --border:#343D54;
  color-scheme:dark; background:linear-gradient(135deg,#111827 0%,#0C1220 100%);
}
.cat-root[data-theme="dark"] .cat-card,
.cat-root[data-theme="dark"] .cat-stat,
.cat-root[data-theme="dark"] .cat-topbar,
.cat-root[data-theme="dark"] .cat-modal,
.cat-root[data-theme="dark"] .cat-input,
.cat-root[data-theme="dark"] .cat-select,
.cat-root[data-theme="dark"] .cat-textarea {
  background:var(--card)!important; color:var(--ink)!important; border-color:var(--border)!important;
}
.cat-root[data-theme="dark"] .cat-login-form-panel { background:rgba(10,22,46,.58)!important; }
.cat-root[data-theme="dark"] .cat-btn-ghost:hover { background:var(--surface); }
.cat-root[data-theme="dark"] .cat-table th,
.cat-root[data-theme="dark"] .cat-table td { border-color:var(--border); }
.cat-disp{font-family:'Space Grotesk',sans-serif;}
.cat-mono{font-family:'IBM Plex Mono',monospace;}
@keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
@keyframes floatIn { from { opacity:0; transform:translateY(18px) scale(.98); } to { opacity:1; transform:translateY(0) scale(1); } }
@keyframes catWelcomeEnter { from { opacity:0; transform:translateY(22px) scale(.96); filter:blur(8px); } to { opacity:1; transform:translateY(0) scale(1); filter:blur(0); } }
@keyframes catWelcomeExit { to { opacity:0; transform:translateY(-14px) scale(.98); filter:blur(6px); } }
@keyframes catBlueNeonLoop { from { transform:rotate(34deg) translateX(-8%); opacity:.42; } to { transform:rotate(34deg) translateX(16%); opacity:.82; } }
@keyframes catGoldNeonLoop { from { transform:rotate(-34deg) translateX(12%); opacity:.34; } to { transform:rotate(-34deg) translateX(-14%); opacity:.76; } }
@keyframes catBackdropPulse { from { filter:brightness(.98); } to { filter:brightness(1.12); } }
@media (prefers-reduced-motion: reduce) {
  .cat-welcome-card, .cat-login-card { animation:none !important; }
  .cat-login-backdrop, .cat-login-backdrop::before, .cat-login-backdrop::after { animation:none !important; }
}
@keyframes pulseGlow { 0%, 100% { box-shadow: 0 0 0 rgba(43,53,112,0.12);} 50% { box-shadow: 0 0 24px rgba(43,53,112,0.12);} }
.cat-btn{
  font-family:'Inter',sans-serif; font-weight:600; font-size:13px; border-radius:8px;
  padding:9px 16px; border:1px solid transparent; cursor:pointer; display:inline-flex;
  align-items:center; gap:6px; transition:transform .12s ease, box-shadow .12s ease, opacity .15s ease, background .12s ease;
  animation: fadeUp .45s ease both;
}
.cat-btn:hover{transform:translateY(-1px); box-shadow:0 8px 18px rgba(22,27,46,0.08);}
.cat-btn:active{transform:scale(0.97);}
.cat-btn-primary{background:var(--primary); color:#fff;}
.cat-btn-primary:hover{background:var(--primary-dark);}
.cat-btn-accent{background:var(--accent); color:#3A2405;}
.cat-btn-accent:hover{background:var(--accent-dark); color:#fff;}
.cat-btn-ghost{background:transparent; color:var(--primary); border-color:var(--border);}
.cat-btn-ghost:hover{background:#E4E8F3;}
.cat-btn-danger{background:transparent; color:var(--danger); border-color:var(--danger);}
.cat-btn-danger:hover{background:var(--danger-soft);}
.cat-btn:disabled{opacity:0.45; cursor:not-allowed;}
.cat-card{background:var(--card); border:1px solid var(--border); border-radius:12px; padding:20px; animation: floatIn .45s ease both;}
.cat-input, .cat-select, .cat-textarea{
  width:100%; font-family:'Inter',sans-serif; font-size:13.5px; padding:9px 11px;
  border:1px solid var(--border); border-radius:8px; background:#fff; color:var(--ink);
  transition:border-color .12s ease, box-shadow .12s ease, transform .12s ease;
}
.cat-input:hover, .cat-select:hover, .cat-textarea:hover{border-color:#B9C4D8;}
.cat-input:focus, .cat-select:focus, .cat-textarea:focus{outline:2px solid var(--accent); outline-offset:1px; box-shadow:0 0 0 4px rgba(232,163,61,0.12);}
.cat-label{font-size:12px; font-weight:600; color:var(--muted); margin-bottom:5px; display:block; text-transform:uppercase; letter-spacing:.03em;}
.cat-table{width:100%; border-collapse:collapse; font-size:13px;}
.cat-table th{text-align:left; padding:10px 12px; font-size:11px; text-transform:uppercase; letter-spacing:.04em; color:var(--muted); border-bottom:1px solid var(--border); font-weight:700;}
.cat-table td{padding:11px 12px; border-bottom:1px solid var(--border); vertical-align:top;}
.cat-table tr:last-child td{border-bottom:none;}
.cat-badge{display:inline-flex; align-items:center; gap:4px; font-size:11px; font-weight:700; padding:3px 9px; border-radius:100px; text-transform:uppercase; letter-spacing:.03em; white-space:nowrap;}
.cat-sidebar-item{display:flex; align-items:center; gap:10px; padding:10px 14px; border:0; border-radius:8px; background:transparent; width:100%; text-align:left; font-family:inherit; font-size:13.5px; font-weight:500; color:#C6CBEA; cursor:pointer; margin-bottom:2px; transition:all .15s ease; animation: fadeUp .35s ease both;}
.cat-sidebar-item:hover{background:rgba(255,255,255,0.08); color:#fff; transform:translateX(2px);}
.cat-sidebar-item.active{background:var(--accent); color:#3A2405; font-weight:700; animation:pulseGlow 2s ease-in-out infinite;}
.cat-modal-overlay{position:fixed; inset:0; background:rgba(22,27,46,0.55); display:flex; align-items:center; justify-content:center; z-index:50; padding:20px;}
.cat-modal{background:#fff; border-radius:14px; padding:24px; width:100%; max-width:520px; max-height:88vh; overflow-y:auto; animation: floatIn .28s ease both;}
.cat-pipeline{display:flex; align-items:center;}
.cat-pipe-node{width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:700; flex-shrink:0; border:2px solid var(--border); background:#fff; color:var(--muted);}
.cat-pipe-node.done{background:var(--primary); border-color:var(--primary); color:#fff;}
.cat-pipe-node.current{background:var(--accent); border-color:var(--accent-dark); color:#3A2405;}
.cat-pipe-line{flex:1; height:2px; background:var(--border); min-width:16px;}
.cat-pipe-line.done{background:var(--primary);}
.cat-delivery-tracker{background:var(--card); border:1px solid var(--border); border-radius:12px; padding:16px 18px;}
.cat-delivery-head{display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:14px;}
.cat-delivery-steps{display:flex; align-items:flex-start;}
.cat-delivery-step{flex:1; min-width:0; display:flex; flex-direction:column; align-items:center; position:relative; text-align:center;}
.cat-delivery-step:not(:last-child)::after{content:""; position:absolute; z-index:0; height:2px; width:calc(100% - 30px); left:calc(50% + 15px); top:14px; background:var(--border);}
.cat-delivery-step.done:not(:last-child)::after{background:var(--primary);}
.cat-delivery-node{z-index:1; width:30px; height:30px; display:grid; place-items:center; border:2px solid var(--border); border-radius:50%; background:var(--card); color:var(--muted); font-size:11px; font-weight:700;}
.cat-delivery-step.done .cat-delivery-node{background:var(--primary); border-color:var(--primary); color:#fff;}
.cat-delivery-step.current .cat-delivery-node{background:var(--accent); border-color:var(--accent-dark); color:#3A2405; box-shadow:0 0 0 4px var(--accent-soft);}
.cat-delivery-label{margin-top:7px; color:var(--muted); font-size:10px; line-height:1.35;}
.cat-report-actions{display:flex; flex-wrap:wrap; justify-content:flex-end; gap:8px; margin-bottom:14px;}
@media print{.cat-sidebar,.cat-topbar,.cat-footer,.cat-report-actions,.cat-modal-overlay{display:none!important}.cat-root,.cat-app-main{min-height:0!important;height:auto!important;background:#fff!important;color:#111!important}.cat-page-scroll{padding:0!important}.cat-card,.cat-delivery-tracker,.cat-stat{break-inside:avoid;box-shadow:none!important;border:1px solid #d7d7d7!important;background:#fff!important;color:#111!important}.cat-table th,.cat-table td{color:#111!important;border-color:#d7d7d7!important}}
.cat-stat{background:#fff; border:1px solid var(--border); border-radius:12px; padding:16px 18px; transition:transform .15s ease, box-shadow .15s ease;}
.cat-stat:hover{transform:translateY(-2px); box-shadow:0 10px 18px rgba(22,27,46,0.05);}
.cat-footer{background:var(--primary-dark); color:#C6CBEA; border-top:3px solid var(--accent); padding:12px 26px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px; text-align:center; flex-shrink:0;}
.cat-footer-names{display:flex; flex-wrap:wrap; justify-content:center; gap:6px 18px; font-size:12px; text-align:center;}
@media (max-width:760px) {
  .cat-app-shell { flex-direction:column; }
  .cat-sidebar { width:100%; flex:0 0 auto; min-height:0; flex-direction:row; flex-wrap:wrap; align-items:center; gap:8px; padding:10px 12px; }
  .cat-sidebar-brand { order:1; flex:0 0 auto; padding:0 2px; }
  .cat-sidebar-nav { order:3; display:flex; flex:1 0 100%; width:100%; min-width:0; overflow-x:auto; scrollbar-width:thin; }
  .cat-sidebar-item { flex:0 0 auto; width:auto; white-space:nowrap; margin:0; padding:9px 10px; }
  .cat-sidebar-logout { order:2; flex:0 0 auto; margin-left:auto; }
  .cat-app-main { min-height:0; }
  .cat-page-scroll { padding:16px; }
  .cat-page-header { flex-wrap:wrap; align-items:center; }
  .cat-dashboard-stats { grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
  .cat-card { overflow-x:auto; }
  .cat-table { min-width:560px; }
  .cat-login-content { padding:18px; }
  .cat-login-card { max-width:560px; flex-direction:column; }
  .cat-login-promo { padding:28px; }
  .cat-login-form-panel { padding:28px 24px; }
}
@media (max-width:520px) {
  .cat-sidebar-brand span { display:none; }
  .cat-sidebar-brand { padding:0; }
  .cat-sidebar-mark { width:30px; height:30px; }
  .cat-sidebar-nav .cat-sidebar-item { gap:6px; padding:8px; font-size:12px; }
  .cat-sidebar-nav .cat-sidebar-item svg { width:14px; height:14px; }
  .cat-topbar { padding:0 14px; }
  .cat-topbar-actions { gap:10px; }
  .cat-theme-toggle { width:36px; height:36px; padding:7px; }
  .cat-page-scroll { padding:14px 12px; }
  .cat-dashboard-stats { gap:8px; }
  .cat-stat { padding:12px; }
  .cat-card { padding:14px; }
  .cat-table { min-width:500px; }
  .cat-login-content { padding:12px; }
  .cat-login-card { border-radius:18px; }
  .cat-login-promo { padding:22px 20px; }
  .cat-login-promo h1 { font-size:28px!important; }
  .cat-login-form-panel { padding:22px 20px; }
  .cat-login-heading h2 { font-size:28px!important; }
}
`;

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------
function uid(prefix) {
  return prefix + "-" + Math.random().toString(36).slice(2, 8);
}

function fmtDate(d) {
  if (!d) return "—";
  const dt = new Date(d + "T00:00:00");
  if (isNaN(dt.getTime())) return d;
  return dt.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

function fmtTime(t) {
  if (!t) return "—";
  const [h, m] = t.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${period}`;
}

function scheduledStart(schedule) {
  if (!schedule?.date || !schedule?.time) return null;
  const start = new Date(`${schedule.date}T${schedule.time}`);
  return Number.isNaN(start.getTime()) ? null : start;
}

function isEvaluationOpen(schedule, now = Date.now()) {
  const start = scheduledStart(schedule);
  return Boolean(start && schedule?.status !== "cancelled" && now >= start.getTime());
}

function getEvaluationProgress(db, schedule) {
  const requiredIds = [...new Set([schedule?.chairId, ...(schedule?.panelIds || [])].filter(Boolean))];
  const evaluations = db.evaluations.filter((evaluation) => evaluation.scheduleId === schedule?.id);
  const submittedIds = new Set(evaluations.map((evaluation) => evaluation.evaluatorId));
  const completedCount = requiredIds.filter((id) => submittedIds.has(id)).length;
  const allComplete = requiredIds.length > 0 && completedCount === requiredIds.length;
  const scores = evaluations.filter((evaluation) => requiredIds.includes(evaluation.evaluatorId));
  const average = scores.length
    ? Math.round((scores.reduce((sum, evaluation) => sum + Number(evaluation.score || 0), 0) / scores.length) * 10) / 10
    : null;
  return { requiredIds, evaluations, submittedIds, completedCount, requiredCount: requiredIds.length, allComplete, average };
}

function useCurrentTime() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 15_000);
    return () => window.clearInterval(timer);
  }, []);
  return now;
}

function exportCsv(fileName, headers, rows) {
  const escapeCell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
  const csv = [headers, ...rows].map((row) => row.map(escapeCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}


const REQUEST_STATUS_LABEL = {
  pending: "Pending", approved: "Approved", rejected: "Rejected",
  scheduled: "Scheduled", completed: "Evaluated", revision_required: "Revisions required", finalized: "Finalized"

};
const REQUEST_STATUS_COLOR = {
  pending: { bg: "#FCEBD1", fg: "#7A4A0A" },
  approved: { bg: "#DDE3F6", fg: "#2B3570" },
  rejected: { bg: "#FBE7E7", fg: "#8C2323" },
  scheduled: { bg: "#DDE3F6", fg: "#2B3570" },
  completed: { bg: "#E1F3EA", fg: "#1F6E48" },
  revision_required: { bg: "#FCEBD1", fg: "#7A4A0A" },
  finalized: { bg: "#E1F3EA", fg: "#1F6E48" }

};

function Badge({ status }) {
  const c = REQUEST_STATUS_COLOR[status] || { bg: "#eee", fg: "#333" };
  return (
    <span className="cat-badge" style={{ background: c.bg, color: c.fg }}>
      {REQUEST_STATUS_LABEL[status] || status}
    </span>
  );
}

const PIPELINE_STAGES = ["pending", "approved", "scheduled", "revision_required", "completed", "finalized"];
const PIPELINE_LABELS = ["Requested", "Approved", "Scheduled", "Revisions", "Evaluated", "Finalized"];


function PipelineStepper({ status }) {
  if (status === "rejected") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#8C2323", fontWeight: 600, fontSize: 13.5 }}>
        <XCircle size={18} /> Request rejected
      </div>
    );
  }
  const idx = PIPELINE_STAGES.indexOf(status);
  return (
    <div className="cat-pipeline">
      {PIPELINE_STAGES.map((s, i) => (
        <div key={s} style={{ display: "flex", alignItems: "center", flex: i < PIPELINE_STAGES.length - 1 ? 1 : "0 0 auto" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div className={`cat-pipe-node ${i < idx ? "done" : i === idx ? "current" : ""}`}>
              {i < idx ? <CheckCircle2 size={15} /> : i + 1}
            </div>
            <span className="cat-mono" style={{ fontSize: 10, color: "var(--muted)", whiteSpace: "nowrap" }}>{PIPELINE_LABELS[i]}</span>
          </div>
          {i < PIPELINE_STAGES.length - 1 && <div className={`cat-pipe-line ${i < idx ? "done" : ""}`} style={{ marginBottom: 18 }} />}
        </div>
      ))}
    </div>
  );
}

function DeliveryTracker({ request, schedule, progress, now = Date.now() }) {
  if (!request) {
    return <div className="cat-delivery-tracker"><span className="cat-label">Defense tracker</span><p style={{ margin: 0, color: "var(--muted)", fontSize: 13 }}>No defense request has been submitted yet.</p></div>;
  }

  if (request.status === "rejected") {
    return <div className="cat-delivery-tracker"><span className="cat-label">Defense tracker</span><Badge status="rejected" /></div>;
  }

  const isScheduled = Boolean(schedule && schedule.status !== "cancelled");
  const started = isScheduled && isEvaluationOpen(schedule, now);
  const finished = Boolean(progress?.allComplete || request.status === "finalized");
  const stage = finished ? 4 : request.status === "completed" ? 4 : started ? 3 : request.status === "scheduled" ? 2 : request.status === "approved" ? 1 : 0;
  const steps = ["Request sent", "Approved", "Scheduled", "Defense day", "Evaluation complete"];
  const statusText = finished ? "All panel evaluations are in" : request.status === "completed" ? "Evaluation complete" : started ? "Defense is in progress" : request.status === "scheduled" ? "Scheduled" : request.status === "approved" ? "Approved" : "Request received";

  return (
    <section className="cat-delivery-tracker" aria-label="Defense delivery tracker">
      <div className="cat-delivery-head">
        <div>
          <span className="cat-label" style={{ marginBottom: 4 }}>Defense tracker</span>
          <strong style={{ fontSize: 13.5 }}>{statusText}</strong>
        </div>
        {isScheduled && <span className="cat-mono" style={{ color: "var(--muted)", fontSize: 11, textAlign: "right" }}>{fmtDate(schedule.date)} · {fmtTime(schedule.time)}</span>}
      </div>
      <div className="cat-delivery-steps" aria-label={`Progress: ${steps[stage]}`}>
        {steps.map((label, index) => (
          <div key={label} className={`cat-delivery-step${index < stage ? " done" : ""}${index === stage ? " current" : ""}`}>
            <span className="cat-delivery-node">{index < stage ? <CheckCircle2 size={15} aria-hidden="true" /> : index + 1}</span>
            <span className="cat-delivery-label">{label}</span>
          </div>
        ))}
      </div>
      {isScheduled && !started && !finished && (
        <p style={{ margin: "12px 0 0", color: "var(--muted)", fontSize: 12 }}>
          Evaluation opens at the scheduled defense time: {fmtDate(schedule.date)} · {fmtTime(schedule.time)}.
        </p>
      )}
      {progress && <p style={{ margin: "10px 0 0", color: "var(--muted)", fontSize: 12 }}>{progress.completedCount} of {progress.requiredCount} panel evaluations submitted</p>}
    </section>
  );
}

function ReportActions({ fileName, headers, rows }) {
  return (
    <div className="cat-report-actions">
      <button type="button" className="cat-btn cat-btn-ghost" onClick={() => exportCsv(fileName, headers, rows)}><Download size={14} aria-hidden="true" /> Download CSV</button>
      <button type="button" className="cat-btn cat-btn-ghost" onClick={() => window.print()}><Printer size={14} aria-hidden="true" /> Print</button>
    </div>
  );
}

function Modal({ title, onClose, children, width }) {
  return (
    <div className="cat-modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="cat-modal" style={width ? { maxWidth: width } : undefined}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 className="cat-disp" style={{ margin: 0, fontSize: 17 }}>{title}</h3>
          <button className="cat-btn cat-btn-ghost" style={{ padding: 6 }} onClick={onClose} aria-label="Close"><X size={16} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

function EmptyState({ text }) {
  return (
    <div style={{ padding: "34px 12px", textAlign: "center", color: "var(--muted)", fontSize: 13.5 }}>
      {text}
    </div>
  );
}

function DevelopersFooter() {
  return (
    <footer className="cat-footer">
      <span style={{ color: "var(--accent)", fontSize: 12, fontWeight: 700, textTransform: "uppercase" }}>Developers</span>
      <div className="cat-footer-names">
        <span>Francis Gabriel Garcia</span>
        <span>Bea Manallo</span>
        <span>Gian Ocsina</span>
        <span>Jobelle Llaguno</span>
      </div>
    </footer>
  );
}

// ---------------------------------------------------------------------------
// seed data
// ---------------------------------------------------------------------------
const ROLE_PASSWORDS = {
  adviser: "Admin01",
  panel: "Panel02",
  student: "Students03"
};

function seedDB() {
  const users = [
    { id: "u-adv1", name: "Maam Grace", email: "maam.grace@catalist.edu", role: "adviser", password: ROLE_PASSWORDS.adviser },
    { id: "u-panel1", name: "Sir Ian", email: "sir.ian@catalist.edu", role: "panel", password: ROLE_PASSWORDS.panel },
    { id: "u-panel2", name: "Sir Peter", email: "sir.peter@catalist.edu", role: "panel", password: ROLE_PASSWORDS.panel },
    { id: "u-panel3", name: "Sir Allan", email: "sir.allan@catalist.edu", role: "panel", password: ROLE_PASSWORDS.panel },
    { id: "u-stu-francis", name: "Francis", email: "francis@catalist.edu", role: "student", password: ROLE_PASSWORDS.student },
    { id: "u-stu-bea", name: "Bea", email: "bea@catalist.edu", role: "student", password: ROLE_PASSWORDS.student },
    { id: "u-stu-gian", name: "Gian", email: "gian@catalist.edu", role: "student", password: ROLE_PASSWORDS.student },
    { id: "u-stu-jobelle", name: "Jobelle", email: "jobelle@catalist.edu", role: "student", password: ROLE_PASSWORDS.student }
  ];

  const projects = [];


  const rooms = [
    { id: "room-1", name: "Room 301", capacity: 15 },
    { id: "room-2", name: "Room 302", capacity: 10 },
    { id: "room-3", name: "Computer Lab 1", capacity: 20 }
  ];

  const requests = [];


  return { users, projects, rooms, requests, schedules: [], evaluations: [], manuscripts: [] };

}

async function readApiResult(response) {
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.error || `CATaList API request failed (${response.status}). Check PostgreSQL and DATABASE_URL.`);
  }
  return result;
}

function describeDatabaseChange(previousDb, nextDb) {
  if (!previousDb) return "Changes saved successfully.";

  const collections = {
    users: { singular: "User", plural: "users" },
    projects: { singular: "Project", plural: "projects" },
    rooms: { singular: "Room", plural: "rooms" },
    requests: { singular: "Request", plural: "requests" },
    schedules: { singular: "Defense schedule", plural: "defense schedules" },
    evaluations: { singular: "Evaluation", plural: "evaluations" },
    manuscripts: { singular: "Manuscript", plural: "manuscripts" },
  };
  const messages = [];

  Object.entries(collections).forEach(([key, labels]) => {
    const previousItems = Array.isArray(previousDb[key]) ? previousDb[key] : [];
    const nextItems = Array.isArray(nextDb[key]) ? nextDb[key] : [];
    const previousById = new Map(previousItems.map((item) => [item.id, item]));
    const nextById = new Map(nextItems.map((item) => [item.id, item]));
    const createdCount = nextItems.filter((item) => !previousById.has(item.id)).length;
    const deletedCount = previousItems.filter((item) => !nextById.has(item.id)).length;
    const updatedItems = nextItems.filter((item) => {
      const previousItem = previousById.get(item.id);
      return previousItem && JSON.stringify(previousItem) !== JSON.stringify(item);
    });

    if (createdCount) messages.push(`${createdCount} ${createdCount === 1 ? labels.singular : labels.plural} created successfully.`);
    if (deletedCount) messages.push(`${deletedCount} ${deletedCount === 1 ? labels.singular : labels.plural} deleted successfully.`);

    if (updatedItems.length === 1 && key === "requests") {
      const previousItem = previousById.get(updatedItems[0].id);
      const updatedItem = updatedItems[0];
      if (previousItem.status !== updatedItem.status && REQUEST_STATUS_LABEL[updatedItem.status]) {
        messages.push(`Request ${REQUEST_STATUS_LABEL[updatedItem.status].toLowerCase()} successfully.`);
      } else {
        messages.push("Request updated successfully.");
      }
    } else if (updatedItems.length) {
      const label = updatedItems.length === 1 ? labels.singular : labels.plural;
      messages.push(`${updatedItems.length} ${label} updated successfully.`);
    }
  });

  return messages.length ? messages.join(" ") : "Action processed successfully.";
}

function nextWeekday(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

// ---------------------------------------------------------------------------
// conflict detection
// ---------------------------------------------------------------------------
function checkConflicts(db, { date, time, roomId, adviserId, chairId, panelIds, excludeScheduleId }) {
  const conflicts = [];
  const involved = [chairId, ...panelIds].filter(Boolean);
  db.schedules.forEach((s) => {
    if (s.id === excludeScheduleId) return;
    if (s.status === "cancelled") return;
    if (s.date !== date || s.time !== time) return;
    if (roomId && s.roomId === roomId) {
      const r = db.rooms.find((r) => r.id === roomId);
      conflicts.push(`${r ? r.name : "This room"} is already booked at this date and time.`);
    }
    if (adviserId && s.adviserId === adviserId) {
      const u = db.users.find((u) => u.id === adviserId);
      conflicts.push(`${u ? u.name : "This adviser"} already has a defense scheduled at this date and time.`);
    }
    const sInvolved = [s.chairId, ...s.panelIds];
    involved.forEach((id) => {
      if (sInvolved.includes(id)) {
        const u = db.users.find((u) => u.id === id);
        conflicts.push(`${u ? u.name : "A panel member"} is already assigned to another defense at this date and time.`);
      }
    });
  });
  return [...new Set(conflicts)];
}

// ---------------------------------------------------------------------------
// main app
// ---------------------------------------------------------------------------
export default function App() {
  const [db, setDb] = useState(null);
  const databaseRef = useRef(null);
  const persistedDatabaseRef = useRef(null);
  const persistQueueRef = useRef(Promise.resolve());
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("dashboard");
  const [toast, setToast] = useState(null);
  const [databaseError, setDatabaseError] = useState("");
  const [theme, setTheme] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  );

  function toggleTheme() {
    setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark");
  }

  useEffect(() => { init(); }, []);

  async function init() {
    try {
      setLoading(true);
      setDatabaseError("");
      const response = await fetch("/api/state");
      const result = await readApiResult(response);

      let loadedDb = result.state;
      if (!loadedDb) {
        loadedDb = seedDB();
        const saveResponse = await fetch("/api/state", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ state: loadedDb })
        });
        await readApiResult(saveResponse);
      }

      loadedDb = { ...loadedDb, manuscripts: Array.isArray(loadedDb.manuscripts) ? loadedDb.manuscripts : [] };
      databaseRef.current = loadedDb;
      persistedDatabaseRef.current = loadedDb;

      setDb(loadedDb);
      const savedSession = sessionStorage.getItem(SESSION_KEY);
      if (savedSession) {
        const { userId } = JSON.parse(savedSession);
        setCurrentUser(loadedDb.users.find((user) => user.id === userId) || null);
      }
    } catch (error) {
      setDatabaseError(error.message || "Could not connect to the CATaList API.");
    } finally {
      setLoading(false);
    }
  }

  function showToast(message, type = "info") {
    setToast({ message, type });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast(null), 4_500);
  }

  async function persist(newDb) {
    const previousDb = databaseRef.current;
    databaseRef.current = newDb;
    setDb(newDb);
    const updatedCurrentUser = newDb.users.find((user) => user.id === currentUser?.id);
    if (updatedCurrentUser) {
      if (updatedCurrentUser.role !== currentUser?.role) setView("dashboard");
      setCurrentUser(updatedCurrentUser);
    }

    const queuedWrite = persistQueueRef.current.catch(() => {}).then(async () => {
      const response = await fetch("/api/state", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state: newDb })
      });
      await readApiResult(response);
      persistedDatabaseRef.current = newDb;
    });

    persistQueueRef.current = queuedWrite;

    try {
      await queuedWrite;
      showToast(describeDatabaseChange(previousDb, newDb));
      return true;
    } catch (error) {

      if (databaseRef.current === newDb) {
        databaseRef.current = persistedDatabaseRef.current;
        setDb(persistedDatabaseRef.current);
        const restoredCurrentUser = persistedDatabaseRef.current.users.find((user) => user.id === currentUser?.id);
        if (restoredCurrentUser) setCurrentUser(restoredCurrentUser);
      }
      showToast(error.message || "Couldn't save changes to Neon.", "error");
      return false;
    }
  }


  async function login(user) {
    setCurrentUser(user);
    setView("dashboard");
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));
  }

  async function logout() {
    setCurrentUser(null);
    setView("dashboard");
    sessionStorage.removeItem(SESSION_KEY);
  }


  if (loading) {
    return (
      <div className="cat-root cat-loading-root" data-theme={theme}>
        <style>{TOKENS}</style>
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--muted)" }}>
          <FlaskConical size={20} />
          <span>Loading CATaList…</span>
        </div>
      </div>
    );
  }

  if (databaseError) {
    return (
      <div className="cat-root cat-error-root" data-theme={theme}>
        <style>{TOKENS}</style>
        <div className="cat-card" style={{ maxWidth: 520 }}>
          <h1 className="cat-disp" style={{ marginTop: 0 }}>Database unavailable</h1>
          <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>{databaseError}</p>
          <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>Start the API and configure its PostgreSQL connection, then retry.</p>
          <button className="cat-btn cat-btn-primary" onClick={init}>Retry connection</button>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="cat-root cat-login-root" data-theme={theme}>
        <style>{TOKENS}</style>
        <LoginScreen db={db} onLogin={login} />
      </div>
    );
  }

  return (
    <div className="cat-root cat-app-shell" data-theme={theme}>
      <style>{TOKENS}</style>
      <Sidebar role={currentUser.role} view={view} setView={setView} />
      <div className="cat-app-main">
        <TopBar user={currentUser} theme={theme} onToggleTheme={toggleTheme} onLogout={logout} />
        <main className="cat-page-scroll">
          <PageRouter
            role={currentUser.role}
            currentUser={currentUser}
            view={view}
            setView={setView}
            db={db}
            persist={persist}
            showToast={showToast}
          />
        </main>
        <DevelopersFooter />
      </div>
      {toast && (
        <div
          role={toast.type === "error" ? "alert" : "status"}
          aria-live={toast.type === "error" ? "assertive" : "polite"}
          aria-atomic="true"
          style={{
            position: "fixed", top: 20, left: "50%", right: "auto", transform: "translateX(-50%)",
            width: "min(420px, calc(100vw - 40px))", padding: 16,
            border: `1px solid var(--border)`, borderLeft: `4px solid ${toast.type === "error" ? "var(--danger)" : "var(--success)"}`,
            borderRadius: 14, background: "var(--card)", color: "var(--ink)",
            boxShadow: "0 16px 44px rgba(10, 18, 38, .22)", display: "grid",
            gridTemplateColumns: "auto 1fr auto", alignItems: "start", gap: 12, zIndex: 200
          }}
        >
          <div style={{ color: toast.type === "error" ? "var(--danger)" : "var(--success)", paddingTop: 1 }}>
            {toast.type === "error" ? <AlertTriangle size={19} aria-hidden="true" /> : <CheckCircle2 size={19} aria-hidden="true" />}
          </div>
          <div>
            <strong style={{ display: "block", fontSize: 15, marginBottom: 5 }}>
              {toast.type === "error" ? "Action could not be completed" : "Action completed successfully"}
            </strong>
            <span style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.55 }}>{toast.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            style={{ border: 0, background: "transparent", color: "var(--muted)", padding: 2, cursor: "pointer" }}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// login
// ---------------------------------------------------------------------------
function AppLogoMark({ size = 56 }) {
  return (
    <img
      src={CATALIST_LOGO_URL}
      alt="CATaList logo surrounded by books, a laptop, and a magnifying glass"
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        display: "block",
        borderRadius: 12,
        background: "transparent"
      }}
    />
  );
}

function LoginScreen({ db, onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [entryPhase, setEntryPhase] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "login"
      : "welcome"
  );
  const loginHeadingRef = useRef(null);
  const welcomeTimerRef = useRef(null);
  const welcomeExitTimerRef = useRef(null);
  const welcomeTransitionStartedRef = useRef(false);

  function continueToSignIn() {
    if (welcomeTransitionStartedRef.current) return;
    welcomeTransitionStartedRef.current = true;
    window.clearTimeout(welcomeTimerRef.current);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEntryPhase("login");
      return;
    }

    setEntryPhase("exiting");
    welcomeExitTimerRef.current = window.setTimeout(() => setEntryPhase("login"), 420);
  }

  useEffect(() => {
    if (entryPhase === "login") return undefined;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const skipIntroForReducedMotion = (event) => {
      if (event.matches) continueToSignIn();
    };

    motionPreference.addEventListener("change", skipIntroForReducedMotion);
    welcomeTimerRef.current = window.setTimeout(continueToSignIn, 5000);

    return () => {
      window.clearTimeout(welcomeTimerRef.current);
      window.clearTimeout(welcomeExitTimerRef.current);
      motionPreference.removeEventListener("change", skipIntroForReducedMotion);
    };
  }, []);

  useEffect(() => {
    if (entryPhase === "login") loginHeadingRef.current?.focus();
  }, [entryPhase]);

  function handleSubmit(event) {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    const user = db.users.find((account) => account.email.toLowerCase() === normalizedEmail);
    if (!user || password !== user.password) {
      setError("Email or password is incorrect.");
      return;
    }
    setError("");
    onLogin(user);
  }

  return (
    <div className="cat-login-screen">
      <div className="cat-login-backdrop" aria-hidden="true" />
      <div className="cat-login-content">
        {entryPhase === "login" ? (
        <div className="cat-login-card">
        <div className="cat-login-promo">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 40 }}>
              <div style={{ width: 58, height: 58, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,0.12)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.1)" }}>
                <AppLogoMark size={52} />
              </div>
              <span className="cat-disp" style={{ fontSize: 26, fontWeight: 700 }}>CATaList</span>
            </div>
            <h1 className="cat-disp" style={{ fontSize: 34, lineHeight: 1.2, margin: "0 0 16px" }}>
              The catalyst for thesis and capstone defenses.
            </h1>
            <p style={{ fontSize: 14.5, lineHeight: 1.7, color: "#C6CBEA", maxWidth: 420 }}>
              One platform for defense requests, scheduling, panel assignment, room allocation, evaluation, and reporting - replacing spreadsheets, paper forms, and group chats.
            </p>
          </div>
          <div style={{ display: "flex", gap: 26, flexWrap: "wrap" }}>
            {["Requested", "Scheduled", "Evaluated", "Finalized"].map((s, i) => (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className="cat-mono" style={{ color: "var(--accent)", fontSize: 12 }}>0{i + 1}</span>
                <span style={{ fontSize: 12.5, color: "#C6CBEA" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cat-login-form-panel">
          <div style={{ maxWidth: 360, margin: "0 auto" }}>
            <div className="cat-login-heading">
              <h2 ref={loginHeadingRef} tabIndex={-1} className="cat-disp" style={{ fontSize: 32, margin: 0 }}>Sign in</h2>
            </div>
            <p style={{ color: "var(--muted)", fontSize: 13.5, margin: "0 0 24px" }}>
              Sign in with your CATaList email and password.
            </p>

            <form onSubmit={handleSubmit} onKeyDown={(event) => {
              if (event.key === "Enter" && (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229)) event.preventDefault();
            }}>
              <label className="cat-label" htmlFor="login-email">Email</label>
              <input id="login-email" className="cat-input" type="email" autoComplete="username" required placeholder="name@catalist.edu" value={email}
                onChange={(event) => setEmail(event.target.value)} style={{ marginBottom: 14 }} />

              <label className="cat-label" htmlFor="login-password">Password</label>
              <div style={{ position: "relative", marginBottom: 10 }}>
                <input id="login-password" className="cat-input" type={showPassword ? "text" : "password"} autoComplete="current-password" required placeholder="Enter your password" value={password}
                  onChange={(e) => setPassword(e.target.value)} style={{ paddingRight: 40 }} />
                <button type="button" aria-label={showPassword ? "Hide password" : "Show password"}
                  title={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((visible) => !visible)}
                  style={{ position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 6, border: 0, background: "transparent", color: "var(--muted)", cursor: "pointer" }}>
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              {error && (
                <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#8C2323", fontSize: 12.5, marginBottom: 12 }}>
                  <AlertTriangle size={14} /> {error}
                </div>
              )}

              <button className="cat-btn cat-btn-primary" type="submit" style={{ width: "100%", justifyContent: "center", padding: "11px 0", marginTop: 6 }}>
                Sign in <ChevronRight size={15} />
              </button>
            </form>

            <p style={{ margin: "28px 0 0", paddingTop: 18, borderTop: "1px solid var(--border)", color: "var(--muted)", fontSize: 13, lineHeight: 1.7 }}>
              CATaList the unofficial defense scheduling system of Computer Arts and Technological College Inc.
            </p>
          </div>
        </div>
          </div>
        ) : (
          <section className={`cat-welcome-card${entryPhase === "exiting" ? " is-exiting" : ""}`} aria-labelledby="cat-welcome-title">
            <div className="cat-welcome-logo"><AppLogoMark size={80} /></div>
            <h1 id="cat-welcome-title" className="cat-welcome-title cat-disp">
              <span>WELCOME TO</span>
              CATaList
            </h1>
            <p className="cat-welcome-copy">
              The unofficial defense scheduling system of Computer Arts and Technological College Inc.
            </p>
          </section>
        )}
      </div>
      <DevelopersFooter />
    </div>
  );
}

// ---------------------------------------------------------------------------
// shell: sidebar + topbar
// ---------------------------------------------------------------------------
const NAV = {
  adviser: [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "users", label: "Users", icon: Users },
    { key: "projects", label: "Projects", icon: FolderKanban },
    { key: "requests", label: "Defense requests", icon: ClipboardList },
    { key: "scheduling", label: "Scheduling", icon: CalendarClock },
    { key: "rooms", label: "Rooms", icon: DoorOpen },
    { key: "reports", label: "Reports", icon: FileBarChart2 },
    { key: "advisees", label: "My advisees", icon: FolderKanban },
    { key: "schedules", label: "Defense schedules", icon: CalendarClock },
    { key: "manuscripts", label: "Manuscripts", icon: FileText }

  ],
  panel: [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "assigned", label: "Assigned defenses", icon: ClipboardList },
    { key: "evaluate", label: "Submit evaluation", icon: ClipboardCheck },
    { key: "summary", label: "Evaluation summaries", icon: FileBarChart2 },
    { key: "manuscripts", label: "Manuscripts", icon: FileText }

  ],
  student: [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "project", label: "My project", icon: FolderKanban },
    { key: "request", label: "Submit request", icon: ClipboardList },
    { key: "schedule", label: "My schedule", icon: CalendarClock },
    { key: "result", label: "My result", icon: ClipboardCheck },
    { key: "manuscripts", label: "Manuscript", icon: FileText }

  ]
};

function Sidebar({ role, view, setView }) {
  const items = NAV[role] || [];
  return (
    <aside className="cat-sidebar">
      <div className="cat-sidebar-brand">
        <div className="cat-sidebar-mark"><AppLogoMark size={34} /></div>
        <span className="cat-disp" style={{ color: "#fff", fontSize: 16.5, fontWeight: 700 }}>CATaList</span>
      </div>
      <nav className="cat-sidebar-nav" aria-label="Main navigation">
        {items.map((item) => (
          <button key={item.key} type="button" className={`cat-sidebar-item ${view === item.key ? "active" : ""}`} onClick={() => setView(item.key)} aria-current={view === item.key ? "page" : undefined}>
            <item.icon size={16} /> {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";
  return (
    <button type="button" className="cat-theme-toggle" onClick={onToggle} aria-pressed={isDark} aria-label={`Switch to ${isDark ? "light" : "dark"} mode`} title={`Switch to ${isDark ? "light" : "dark"} mode`}>
      {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
}

function TopBar({ user, theme, onToggleTheme, onLogout }) {
  const roleLabels = { adviser: "Adviser / Admin", panel: "Panel member", student: "Student" };
  const initials = user.name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();
  return (
    <header className="cat-topbar">
      <div className="cat-topbar-actions">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ width: 32, height: 32, borderRadius: "50%", background: "var(--accent-soft)", color: "var(--accent-dark)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12.5, fontWeight: 700 }} aria-hidden="true">
            {initials}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.25 }}>{user.name}</div>
            <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.25 }}>{roleLabels[user.role]}</div>
          </div>
        </div>
        <button type="button" className="cat-btn cat-btn-ghost" onClick={onLogout} style={{ whiteSpace: "nowrap", padding: "8px 11px" }}>
          <LogOut size={15} aria-hidden="true" /> Sign out
        </button>
      </div>
    </header>
  );
}

// ---------------------------------------------------------------------------
// page router
// ---------------------------------------------------------------------------
function PageRouter(props) {
  const { role, view } = props;
  if (role === "adviser") {
    switch (view) {
      case "dashboard": return <CoordinatorDashboard {...props} />;
      case "users": return <UsersPage {...props} />;
      case "projects": return <ProjectsPage {...props} />;
      case "requests": return <RequestsPage {...props} />;
      case "scheduling": return <SchedulingPage {...props} />;
      case "rooms": return <RoomsPage {...props} />;
      case "reports": return <ReportsPage {...props} />;
      case "advisees": return <AdviserAdvisees {...props} />;
      case "schedules": return <AdviserSchedules {...props} />;
      case "manuscripts": return <ManuscriptsPage {...props} />;

      default: return null;
    }
  }
  if (role === "panel") {
    switch (view) {
      case "dashboard": return <PanelDashboard {...props} />;
      case "assigned": return <PanelAssigned {...props} />;
      case "evaluate": return <PanelEvaluate {...props} />;
      case "summary": return <PanelSummary {...props} />;
      case "manuscripts": return <ManuscriptsPage {...props} />;
      default: return null;
    }
  }
  if (role === "student") {
    switch (view) {
      case "dashboard": return <StudentDashboard {...props} />;
      case "project": return <StudentProject {...props} />;
      case "request": return <StudentRequest {...props} />;
      case "schedule": return <StudentSchedule {...props} />;
      case "result": return <StudentResult {...props} />;
      case "manuscripts": return <ManuscriptsPage {...props} />;

      default: return null;
    }
  }
  return null;
}

function PageHeader({ title, subtitle, action }) {
  return (
    <div className="cat-page-header">
      <div>
        <h1 className="cat-disp" style={{ fontSize: 21, margin: "0 0 4px" }}>{title}</h1>
        {subtitle && <p style={{ fontSize: 13.5, color: "var(--muted)", margin: 0 }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ---------------------------------------------------------------------------
// shared lookups
// ---------------------------------------------------------------------------
function useLookups(db) {
  return useMemo(() => {
    const userById = Object.fromEntries(db.users.map((u) => [u.id, u]));
    const projectById = Object.fromEntries(db.projects.map((p) => [p.id, p]));
    const roomById = Object.fromEntries(db.rooms.map((r) => [r.id, r]));
    const requestById = Object.fromEntries(db.requests.map((r) => [r.id, r]));
    return { userById, projectById, roomById, requestById };
  }, [db]);
}

function projectStudentNames(project, userById) {
  return project.studentIds.map((id) => userById[id]?.name || "—").join(", ");
}

// ---------------------------------------------------------------------------
// ADMIN pages
// ---------------------------------------------------------------------------
function CoordinatorDashboard({ db }) {
  const { projectById, userById } = useLookups(db);
  const pending = db.requests.filter((r) => r.status === "pending").length;
  const upcoming = db.schedules.filter((s) => s.status === "scheduled").length;
  const active = db.projects.filter((p) => p.status === "ongoing").length;
  const counts = { pending: 0, approved: 0, scheduled: 0, completed: 0, finalized: 0, rejected: 0 };
  db.requests.forEach((r) => { counts[r.status] = (counts[r.status] || 0) + 1; });

  const nextDefenses = [...db.schedules]
    .filter((s) => s.status !== "cancelled")
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
    .slice(0, 5);

  return (
    <div>
      <PageHeader title="Admin dashboard" subtitle="Overview of the defense pipeline across all projects." />
      <div className="cat-dashboard-stats">
        <StatCard label="Active projects" value={active} />
        <StatCard label="Pending requests" value={pending} highlight={pending > 0} />
        <StatCard label="Scheduled defenses" value={upcoming} />
        <StatCard label="Rooms available" value={db.rooms.length} />
      </div>

      <div className="cat-card" style={{ marginBottom: 20 }}>
        <p className="cat-label" style={{ marginBottom: 16 }}>Requests by pipeline stage</p>
        <div style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
          {PIPELINE_STAGES.map((s, i) => (
            <div key={s} style={{ textAlign: "center" }}>
              <div className="cat-disp" style={{ fontSize: 24 }}>{counts[s] || 0}</div>
              <div style={{ fontSize: 11.5, color: "var(--muted)" }}>{PIPELINE_LABELS[i]}</div>
            </div>
          ))}
          {counts.rejected > 0 && (
            <div style={{ textAlign: "center" }}>
              <div className="cat-disp" style={{ fontSize: 24, color: "#8C2323" }}>{counts.rejected}</div>
              <div style={{ fontSize: 11.5, color: "var(--muted)" }}>Rejected</div>
            </div>
          )}
        </div>
      </div>

      <div className="cat-card">
        <p className="cat-label" style={{ marginBottom: 12 }}>Upcoming defenses</p>
        {nextDefenses.length === 0 ? <EmptyState text="No defenses scheduled yet." /> : (
          <table className="cat-table">
            <thead><tr><th>Project</th><th>Date</th><th>Time</th><th>Room</th><th>Status</th></tr></thead>
            <tbody>
              {nextDefenses.map((s) => {
                const req = db.requests.find((r) => r.id === s.requestId);
                const proj = req ? projectById[req.projectId] : null;
                return (
                  <tr key={s.id}>
                    <td>{proj?.title || "—"}</td>
                    <td className="cat-mono">{fmtDate(s.date)}</td>
                    <td className="cat-mono">{fmtTime(s.time)}</td>
                    <td>{db.rooms.find((r) => r.id === s.roomId)?.name || "—"}</td>
                    <td><Badge status={s.status === "completed" ? "completed" : req?.status || s.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <div className="cat-card" style={{ marginTop: 18 }}>
        <p className="cat-label" style={{ marginBottom: 12 }}>Project delivery tracking</p>
        {db.projects.length === 0 ? <EmptyState text="Project progress will appear here when groups are added." /> : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {db.projects.map((project) => {
              const request = db.requests.filter((item) => item.projectId === project.id).sort((a, b) => b.createdAt - a.createdAt)[0];
              const schedule = request ? db.schedules.filter((item) => item.requestId === request.id && item.status !== "cancelled").sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))[0] : null;
              return <div key={project.id}><strong style={{ display: "block", fontSize: 13, marginBottom: 7 }}>{project.title}</strong><DeliveryTracker request={request} schedule={schedule} progress={schedule ? getEvaluationProgress(db, schedule) : null} /></div>;
            })}
          </div>
        )}
      </div>

    </div>
  );
}

function StatCard({ label, value, highlight }) {
  return (
    <div className="cat-stat" style={highlight ? { borderColor: "var(--accent)" } : undefined}>
      <div className="cat-disp" style={{ fontSize: 26 }}>{value}</div>
      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{label}</div>
    </div>
  );
}

function UsersPage({ db, persist, showToast, currentUser }) {
  const [showAdd, setShowAdd] = useState(false);
  const [editingUserId, setEditingUserId] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", role: "student" });
  const editingUser = db.users.find((user) => user.id === editingUserId);
  const emailDomain = "@catalist.edu";

  function closeModal() {
    setShowAdd(false);
    setEditingUserId(null);
    setForm({ name: "", email: "", role: "student" });
  }

  function validateForm(exceptUserId = null) {
    const name = form.name.trim();
    const emailLocalPart = form.email.trim().split("@")[0];
    if (!name || !emailLocalPart) {
      showToast("Enter a name and email.", "error");
      return null;
    }
    if (!/^[a-zA-Z0-9._+-]+$/.test(emailLocalPart)) {
      showToast("Use only letters, numbers, dots, underscores, plus signs, or hyphens before @catalist.edu.", "error");
      return null;
    }
    const email = `${emailLocalPart}${emailDomain}`;
    if (db.users.some((user) => user.id !== exceptUserId && user.email.toLowerCase() === email.toLowerCase())) {
      showToast("That email address is already assigned to a user.", "error");
      return null;
    }
    return { name, email };
  }

  function addUser() {
    const details = validateForm();
    if (!details) return;
    const newUser = { id: uid("u"), ...details, role: form.role, password: ROLE_PASSWORDS[form.role] };
    persist({ ...db, users: [...db.users, newUser] });
    showToast(`${newUser.name} added as ${newUser.role}.`);
    closeModal();
  }

  function startEditingUser(user) {
    setForm({ name: user.name, email: user.email.split("@")[0], role: user.role });
    setEditingUserId(user.id);
    setShowAdd(false);
  }

  function updateUser() {
    const details = validateForm(editingUserId);
    if (!details || !editingUser) return;
    const updatedUser = { ...editingUser, ...details, role: form.role };
    persist({ ...db, users: db.users.map((user) => user.id === editingUserId ? updatedUser : user) });
    showToast(`${updatedUser.name} updated.`);
    closeModal();
  }

  function removeUser(id) {
    if (id === currentUser.id) { showToast("You can't remove the account you're signed in with.", "error"); return; }
    if (!window.confirm("Remove this user? This does not remove them from existing projects or schedules.")) return;
    persist({ ...db, users: db.users.filter((user) => user.id !== id) });
    showToast("User removed.");
  }

  function updateEmailLocalPart(value) {
    setForm({ ...form, email: value.split("@")[0] });
  }

  const roleLabels = { adviser: "Adviser / Admin", panel: "Panel member", student: "Student" };
  const modalTitle = editingUser ? "Edit user" : "Add user";
  const submitForm = editingUser ? updateUser : addUser;

  return (
    <div>
      <PageHeader title="Users" subtitle="Everyone who can sign in to CATaList."
        action={<button className="cat-btn cat-btn-primary" onClick={() => { setForm({ name: "", email: "", role: "student" }); setEditingUserId(null); setShowAdd(true); }}><Plus size={15} /> Add user</button>} />
      <div className="cat-card">
        <table className="cat-table">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th aria-label="Actions" /></tr></thead>
          <tbody>
            {db.users.map((u) => (
              <tr key={u.id}>
                <td style={{ fontWeight: 600 }}>{u.name}</td>
                <td className="cat-mono" style={{ color: "var(--muted)" }}>{u.email}</td>
                <td>{roleLabels[u.role]}</td>
                <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <button type="button" className="cat-btn cat-btn-ghost" style={{ padding: 6 }} onClick={() => startEditingUser(u)} aria-label={`Edit ${u.name}`} title={`Edit ${u.name}`}>
                      <Pencil size={14} />
                    </button>
                    {u.id !== currentUser.id && u.id !== "u-adv1" && u.email.toLowerCase() !== "maam.grace@catalist.edu" && (
                      <button type="button" className="cat-btn cat-btn-ghost" style={{ padding: 6 }} onClick={() => removeUser(u.id)} aria-label={`Remove ${u.name}`} title={`Remove ${u.name}`}>
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(showAdd || editingUser) && (
        <Modal title={modalTitle} onClose={closeModal}>
          <label className="cat-label" htmlFor="user-name">Full name</label>
          <input id="user-name" className="cat-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ marginBottom: 12 }} placeholder="Juan Dela Cruz" />
          <label className="cat-label" htmlFor="user-email">Email</label>
          <div style={{ display: "flex", alignItems: "stretch", marginBottom: 12 }}>
            <input id="user-email" className="cat-input" type="text" inputMode="email" autoComplete="off" value={form.email} onChange={(e) => updateEmailLocalPart(e.target.value)} style={{ minWidth: 0, borderTopRightRadius: 0, borderBottomRightRadius: 0 }} placeholder="name" aria-describedby="user-email-domain" />
            <span id="user-email-domain" className="cat-input" style={{ width: "auto", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap", borderLeft: 0, borderTopLeftRadius: 0, borderBottomLeftRadius: 0, background: "var(--surface)", color: "var(--muted)" }}>{emailDomain}</span>
          </div>
          <label className="cat-label" htmlFor="user-role">Role</label>
          <select id="user-role" className="cat-select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} style={{ marginBottom: 18 }}>
            <option value="student">Student</option>
            <option value="adviser">Adviser / Admin</option>
            <option value="panel">Panel member</option>
          </select>
          <button type="button" className="cat-btn cat-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={submitForm}>{editingUser ? "Save changes" : "Add user"}</button>
        </Modal>
      )}
    </div>
  );
}

function ProjectsPage({ db, persist, showToast }) {
  const { userById } = useLookups(db);
  const [showAdd, setShowAdd] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const students = db.users.filter((u) => u.role === "student");
  const advisers = db.users.filter((u) => u.role === "adviser");
  const [form, setForm] = useState({ title: "", studentIds: [], adviserId: advisers[0]?.id || "" });

  function toggleStudent(id) {
    setForm((f) => ({ ...f, studentIds: f.studentIds.includes(id) ? f.studentIds.filter((x) => x !== id) : [...f.studentIds, id] }));
  }

  function addProject() {
    if (!form.title.trim()) { showToast("Enter a project title.", "error"); return; }
    if (form.studentIds.length === 0) { showToast("Select at least one student.", "error"); return; }
    if (!form.adviserId) { showToast("Assign an adviser.", "error"); return; }
    const newProject = { id: uid("p"), title: form.title.trim(), studentIds: form.studentIds, adviserId: form.adviserId, status: "ongoing" };
    persist({ ...db, projects: [...db.projects, newProject] });
    showToast("Project added.");
    setForm({ title: "", studentIds: [], adviserId: advisers[0]?.id || "" });
    setShowAdd(false);
  }

  async function deleteProject() {
    if (!projectToDelete || isDeleting) return;
    setIsDeleting(true);
    const requestIds = new Set(db.requests.filter((request) => request.projectId === projectToDelete.id).map((request) => request.id));
    const scheduleIds = new Set(db.schedules.filter((schedule) => requestIds.has(schedule.requestId)).map((schedule) => schedule.id));
    const saved = await persist({
      ...db,
      projects: db.projects.filter((project) => project.id !== projectToDelete.id),
      requests: db.requests.filter((request) => request.projectId !== projectToDelete.id),
      schedules: db.schedules.filter((schedule) => !requestIds.has(schedule.requestId)),
      evaluations: db.evaluations.filter((evaluation) => !scheduleIds.has(evaluation.scheduleId)),
      manuscripts: (db.manuscripts || []).filter((manuscript) => manuscript.projectId !== projectToDelete.id),
    });
    if (saved) setProjectToDelete(null);
    setIsDeleting(false);
  }

  return (
    <div>
      <PageHeader title="Projects" subtitle="Thesis and capstone groups tracked in the system."
        action={<button className="cat-btn cat-btn-primary" onClick={() => setShowAdd(true)}><Plus size={15} /> Add project</button>} />
      <div className="cat-card">
        <table className="cat-table">
          <thead><tr><th>Title</th><th>Students</th><th>Adviser</th><th>Status</th><th aria-label="Actions" /></tr></thead>
          <tbody>
            {db.projects.map((p) => (
              <tr key={p.id}>
                <td style={{ fontWeight: 600, maxWidth: 280 }}>{p.title}</td>
                <td style={{ maxWidth: 220 }}>{projectStudentNames(p, userById)}</td>
                <td>{userById[p.adviserId]?.name || "—"}</td>
                <td><span className="cat-badge" style={{ background: "#DDE3F6", color: "#2B3570" }}>{p.status}</span></td>
                <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                  <button type="button" className="cat-btn cat-btn-danger" style={{ padding: "6px 10px" }} onClick={() => setProjectToDelete(p)} aria-label={`Delete ${p.title}`}>
                    <Trash2 size={14} /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {projectToDelete && (
        <div className="cat-modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget && !isDeleting) setProjectToDelete(null); }}>
          <section className="cat-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-project-title" aria-describedby="delete-project-description">
            <h2 id="delete-project-title" className="cat-disp" style={{ fontSize: 18, margin: "0 0 10px" }}>Delete project?</h2>
            <p id="delete-project-description" style={{ fontSize: 13.5, lineHeight: 1.6, color: "var(--muted)", margin: "0 0 20px" }}>
              Are you sure you want to delete <strong style={{ color: "var(--ink)" }}>{projectToDelete.title}</strong>? This also removes its related defense requests, schedules, evaluations, and manuscript files. This action cannot be undone.
            </p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
              <button type="button" className="cat-btn cat-btn-ghost" onClick={() => setProjectToDelete(null)} disabled={isDeleting}>Cancel</button>
              <button type="button" className="cat-btn cat-btn-danger" onClick={deleteProject} disabled={isDeleting}>
                <Trash2 size={14} /> {isDeleting ? "Deleting…" : "Delete project"}
              </button>
            </div>
          </section>
        </div>
      )}

      {showAdd && (
        <Modal title="Add project" onClose={() => setShowAdd(false)}>
          <label className="cat-label">Project title</label>
          <input className="cat-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} style={{ marginBottom: 12 }} placeholder="e.g. Smart Attendance System" />
          <label className="cat-label">Students</label>
          <div style={{ border: "1px solid var(--border)", borderRadius: 8, padding: 10, marginBottom: 12, maxHeight: 140, overflowY: "auto" }}>
            {students.map((s) => (
              <label key={s.id} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, padding: "3px 0" }}>
                <input type="checkbox" checked={form.studentIds.includes(s.id)} onChange={() => toggleStudent(s.id)} /> {s.name}
              </label>
            ))}
          </div>
          <label className="cat-label">Adviser</label>
          <select className="cat-select" value={form.adviserId} onChange={(e) => setForm({ ...form, adviserId: e.target.value })} style={{ marginBottom: 18 }}>
            {advisers.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
          <button className="cat-btn cat-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={addProject}>Add project</button>
        </Modal>
      )}
    </div>
  );
}

function RequestsPage({ db, persist, showToast }) {
  const { projectById } = useLookups(db);
  const [filter, setFilter] = useState("all");

  function updateStatus(reqId, status) {
    const newRequests = db.requests.map((r) => (r.id === reqId ? {
      ...r,
      status,
      ...(status === "approved" && r.status === "revision_required" ? { preferredDate: nextWeekday(7), preferredTime: "09:00" } : {})
    } : r));
    persist({ ...db, requests: newRequests });
    showToast(status === "approved" ? "Request approved. It is ready to schedule." : "Request rejected.");

  }

  const filtered = db.requests.filter((r) => filter === "all" || r.status === filter);

  return (
    <div>
      <PageHeader title="Defense requests" subtitle="Review and act on requests submitted by students." />
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {["all", "pending", "approved", "scheduled", "revision_required", "completed", "finalized", "rejected"].map((f) => (

          <button key={f} className="cat-btn cat-btn-ghost" style={filter === f ? { background: "var(--primary)", color: "#fff", borderColor: "var(--primary)" } : undefined} onClick={() => setFilter(f)}>
            {f === "all" ? "All" : REQUEST_STATUS_LABEL[f] || f}
          </button>
        ))}
      </div>
      <div className="cat-card">
        {filtered.length === 0 ? <EmptyState text="No requests in this view." /> : (
          <table className="cat-table">
            <thead><tr><th>Project</th><th>Type</th><th>Preferred date</th><th>Preferred time</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 600, maxWidth: 260 }}>{projectById[r.projectId]?.title || "—"}</td>
                  <td>{r.type}</td>
                  <td className="cat-mono">{fmtDate(r.preferredDate)}</td>
                  <td className="cat-mono">{fmtTime(r.preferredTime)}</td>
                  <td><Badge status={r.status} /></td>
                  <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                    {r.status === "pending" && (
                      <>
                        <button className="cat-btn cat-btn-accent" style={{ padding: "6px 10px", marginRight: 6 }} onClick={() => updateStatus(r.id, "approved")}>Approve</button>
                        <button className="cat-btn cat-btn-danger" style={{ padding: "6px 10px" }} onClick={() => updateStatus(r.id, "rejected")}>Reject</button>
                      </>
                    )}
                    {r.status === "revision_required" && (
                      <button className="cat-btn cat-btn-accent" style={{ padding: "6px 10px" }} onClick={() => updateStatus(r.id, "approved")}>Approve reschedule</button>
                    )}

                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function SchedulingPage({ db, persist, showToast }) {
  const { projectById, userById, roomById } = useLookups(db);
  const [scheduling, setScheduling] = useState(null);
  const [editing, setEditing] = useState(null);

  const approvedUnscheduled = db.requests.filter((r) => r.status === "approved");
  const activeSchedules = db.schedules.filter((s) => s.status !== "cancelled");

  function cancelSchedule(schedule) {
    if (!window.confirm("Cancel this scheduled defense? The request will return to Approved.")) return;
    const newSchedules = db.schedules.map((s) => (s.id === schedule.id ? { ...s, status: "cancelled" } : s));
    const newRequests = db.requests.map((r) => (r.id === schedule.requestId ? { ...r, status: "approved" } : r));
    persist({ ...db, schedules: newSchedules, requests: newRequests });
    showToast("Schedule cancelled.");
  }

  return (
    <div>
      <PageHeader title="Scheduling" subtitle="Create schedules for approved requests and manage upcoming defenses." />

      <div className="cat-card" style={{ marginBottom: 20 }}>
        <p className="cat-label" style={{ marginBottom: 12 }}>Approved requests awaiting a schedule</p>
        {approvedUnscheduled.length === 0 ? <EmptyState text="Nothing waiting to be scheduled." /> : (
          <table className="cat-table">
            <thead><tr><th>Project</th><th>Type</th><th>Preferred</th><th></th></tr></thead>
            <tbody>
              {approvedUnscheduled.map((r) => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 600, maxWidth: 280 }}>{projectById[r.projectId]?.title}</td>
                  <td>{r.type}</td>
                  <td className="cat-mono">{fmtDate(r.preferredDate)} · {fmtTime(r.preferredTime)}</td>
                  <td style={{ textAlign: "right" }}>
                    <button className="cat-btn cat-btn-primary" style={{ padding: "6px 12px" }} onClick={() => setScheduling(r)}>Create schedule</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="cat-card">
        <p className="cat-label" style={{ marginBottom: 12 }}>Scheduled and completed defenses</p>
        {activeSchedules.length === 0 ? <EmptyState text="No defenses scheduled yet." /> : (
          <table className="cat-table">
            <thead><tr><th>Project</th><th>Date</th><th>Time</th><th>Room</th><th>Chair</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {activeSchedules.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).map((s) => {
                const req = db.requests.find((r) => r.id === s.requestId);
                const proj = req ? projectById[req.projectId] : null;
                return (
                  <tr key={s.id}>
                    <td style={{ fontWeight: 600, maxWidth: 220 }}>{proj?.title}</td>
                    <td className="cat-mono">{fmtDate(s.date)}</td>
                    <td className="cat-mono">{fmtTime(s.time)}</td>
                    <td>{roomById[s.roomId]?.name}</td>
                    <td>{userById[s.chairId]?.name}</td>
                    <td><Badge status={req?.status || s.status} /></td>
                    <td style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                      {req?.status === "scheduled" && (
                        <>
                          <button className="cat-btn cat-btn-ghost" style={{ padding: "6px 10px", marginRight: 6 }} onClick={() => setEditing(s)}><Pencil size={13} /></button>
                          <button className="cat-btn cat-btn-danger" style={{ padding: "6px 10px" }} onClick={() => cancelSchedule(s)}>Cancel</button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {scheduling && (
        <ScheduleModal db={db} request={scheduling} onClose={() => setScheduling(null)} persist={persist} showToast={showToast} />
      )}
      {editing && (
        <ScheduleModal db={db} request={db.requests.find((r) => r.id === editing.requestId)} existing={editing} onClose={() => setEditing(null)} persist={persist} showToast={showToast} />
      )}
    </div>
  );
}

function ScheduleModal({ db, request, existing, onClose, persist, showToast }) {
  const { projectById } = useLookups(db);
  const project = projectById[request.projectId];
  const panelUsers = db.users.filter((u) => u.role === "panel");

  const [date, setDate] = useState(existing?.date || request.preferredDate);
  const [time, setTime] = useState(existing?.time || request.preferredTime);
  const [roomId, setRoomId] = useState(existing?.roomId || db.rooms[0]?.id || "");
  const [chairId, setChairId] = useState(existing?.chairId || panelUsers[0]?.id || "");
  const [panelIds, setPanelIds] = useState(existing?.panelIds || []);
  const [conflicts, setConflicts] = useState([]);

  function togglePanel(id) {
    setPanelIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  }

  function save() {
    if (!date || !time || !roomId || !chairId) { showToast("Fill in date, time, room, and chairperson.", "error"); return; }
    if (panelIds.includes(chairId)) { showToast("The chairperson can't also be listed as a panel member.", "error"); return; }
    if (panelIds.length === 0) { showToast("Assign at least one panel member.", "error"); return; }

    const selectedStart = new Date(`${date}T${time}`);
    if (Number.isNaN(selectedStart.getTime()) || selectedStart.getTime() <= Date.now()) {
      setConflicts(["Choose a valid future date and time. The selected time must be later than the current time on this computer."]);
      return;
    }

    const alreadyTaken = db.schedules.some((schedule) =>
      schedule.status !== "cancelled" &&
      schedule.id !== existing?.id &&
      schedule.date === date &&
      schedule.time === time
    );
    if (alreadyTaken) {
      setConflicts(["This date and time are already taken by another scheduled defense. Choose a different time."]);
      return;
    }

    const found = checkConflicts(db, {
      date, time, roomId, adviserId: project.adviserId, chairId, panelIds,
      excludeScheduleId: existing?.id
    });
    if (found.length) { setConflicts(found); return; }

    let newSchedules;
    if (existing) {
      newSchedules = db.schedules.map((s) => (s.id === existing.id ? { ...s, date, time, roomId, chairId, panelIds } : s));
    } else {
      const newSchedule = { id: uid("sch"), requestId: request.id, date, time, roomId, chairId, panelIds, adviserId: project.adviserId, status: "scheduled", adviserRemarks: "" };
      newSchedules = [...db.schedules, newSchedule];
    }
    const newRequests = db.requests.map((r) => (r.id === request.id ? { ...r, status: "scheduled" } : r));
    persist({ ...db, schedules: newSchedules, requests: newRequests });
    showToast(existing ? "Schedule updated." : "Defense scheduled.");
    onClose();
  }

  return (
    <Modal title={existing ? "Edit schedule" : "Create schedule"} onClose={onClose} width={560}>
      <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 0, marginBottom: 14 }}>{project?.title} · {request.type} defense</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div>
          <label className="cat-label">Date</label>
          <input className="cat-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <label className="cat-label">Time</label>
          <input className="cat-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
        </div>
      </div>

      <label className="cat-label">Room</label>
      <select className="cat-select" value={roomId} onChange={(e) => setRoomId(e.target.value)} style={{ marginBottom: 12 }}>
        {db.rooms.map((r) => <option key={r.id} value={r.id}>{r.name} (cap. {r.capacity})</option>)}
      </select>

      <label className="cat-label">Chairperson</label>
      <select className="cat-select" value={chairId} onChange={(e) => setChairId(e.target.value)} style={{ marginBottom: 12 }}>
        {panelUsers.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>

      <label className="cat-label">Panel members</label>
      <div style={{ border: "1px solid var(--border)", borderRadius: 8, padding: 10, marginBottom: 6, maxHeight: 120, overflowY: "auto" }}>
        {panelUsers.filter((p) => p.id !== chairId).map((p) => (
          <label key={p.id} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, padding: "3px 0" }}>
            <input type="checkbox" checked={panelIds.includes(p.id)} onChange={() => togglePanel(p.id)} /> {p.name}
          </label>
        ))}
      </div>
      <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 0, marginBottom: 14 }}>Adviser: {db.users.find((u) => u.id === project?.adviserId)?.name || "—"} (assigned automatically)</p>

      {conflicts.length > 0 && (
        <div style={{ background: "var(--danger-soft)", border: "1px solid #F0C6C6", borderRadius: 8, padding: "10px 12px", marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#8C2323", fontWeight: 700, fontSize: 12.5, marginBottom: 6 }}>
            <AlertTriangle size={14} /> Scheduling conflict detected
          </div>
          {conflicts.map((c, i) => <div key={i} style={{ fontSize: 12.5, color: "#8C2323" }}>· {c}</div>)}
        </div>
      )}

      <button className="cat-btn cat-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={save}>
        {existing ? "Save changes" : "Confirm schedule"}
      </button>
    </Modal>
  );
}

function RoomsPage({ db, persist, showToast }) {
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: "", capacity: 10 });

  function addRoom() {
    if (!form.name.trim()) { showToast("Enter a room name.", "error"); return; }
    persist({ ...db, rooms: [...db.rooms, { id: uid("room"), name: form.name.trim(), capacity: Number(form.capacity) || 1 }] });
    showToast("Room added.");
    setForm({ name: "", capacity: 10 });
    setShowAdd(false);
  }

  function removeRoom(id) {
    const inUse = db.schedules.some((s) => s.roomId === id && s.status !== "cancelled");
    if (inUse) { showToast("This room is used in an active schedule and can't be removed.", "error"); return; }
    if (!window.confirm("Remove this room?")) return;
    persist({ ...db, rooms: db.rooms.filter((r) => r.id !== id) });
    showToast("Room removed.");
  }

  return (
    <div>
      <PageHeader title="Rooms" subtitle="Defense venues available for scheduling."
        action={<button className="cat-btn cat-btn-primary" onClick={() => setShowAdd(true)}><Plus size={15} /> Add room</button>} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {db.rooms.map((r) => (
          <div key={r.id} className="cat-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <DoorOpen size={16} color="var(--primary)" />
                <span style={{ fontWeight: 700, fontSize: 14 }}>{r.name}</span>
              </div>
              <button className="cat-btn cat-btn-ghost" style={{ padding: 5 }} onClick={() => removeRoom(r.id)} aria-label="Remove room"><Trash2 size={13} /></button>
            </div>
            <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "8px 0 0" }}>Capacity: {r.capacity}</p>
          </div>
        ))}
      </div>

      {showAdd && (
        <Modal title="Add room" onClose={() => setShowAdd(false)}>
          <label className="cat-label">Room name</label>
          <input className="cat-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ marginBottom: 12 }} placeholder="e.g. Room 205" />
          <label className="cat-label">Capacity</label>
          <input className="cat-input" type="number" min="1" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} style={{ marginBottom: 18 }} />
          <button className="cat-btn cat-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={addRoom}>Add room</button>
        </Modal>
      )}
    </div>
  );
}

function ReportsPage({ db }) {
  const { projectById, userById, roomById } = useLookups(db);
  const [tab, setTab] = useState("schedule");

  const tabs = [
    { key: "schedule", label: "Defense schedule" },
    { key: "panel", label: "Panel assignment" },
    { key: "status", label: "Student status" },
    { key: "evaluation", label: "Evaluation" }
  ];

  const evaluationData = db.schedules
    .filter((schedule) => schedule.status !== "cancelled")
    .map((schedule) => {
      const request = db.requests.find((item) => item.id === schedule.requestId);
      return { schedule, request, project: request ? projectById[request.projectId] : null, progress: getEvaluationProgress(db, schedule) };
    });
  const evaluationRows = evaluationData.flatMap(({ schedule, request, project, progress }) => progress.requiredIds.map((evaluatorId) => {
    const evaluation = progress.evaluations.find((item) => item.evaluatorId === evaluatorId);
    return [project?.title || "", fmtDate(schedule.date), fmtTime(schedule.time), userById[evaluatorId]?.name || "Panel member", evaluation?.score ?? "Pending", evaluation?.recommendation || "", evaluation?.comments || "", `${progress.completedCount}/${progress.requiredCount}`, progress.allComplete ? "Released" : "Awaiting all panel members"];
  }));


  return (
    <div>
      <PageHeader title="Reports" subtitle="Generated automatically from current system data." />
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {tabs.map((t) => (
          <button key={t.key} className="cat-btn cat-btn-ghost" style={tab === t.key ? { background: "var(--primary)", color: "#fff", borderColor: "var(--primary)" } : undefined} onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="cat-card">
        {tab === "schedule" && (
          db.schedules.length === 0 ? <EmptyState text="No schedules yet." /> : (
            <table className="cat-table">
              <thead><tr><th>Project</th><th>Type</th><th>Date</th><th>Time</th><th>Room</th><th>Status</th></tr></thead>
              <tbody>
                {db.schedules.map((s) => {
                  const req = db.requests.find((r) => r.id === s.requestId);
                  return (
                    <tr key={s.id}>
                      <td>{req ? projectById[req.projectId]?.title : "—"}</td>
                      <td>{req?.type}</td>
                      <td className="cat-mono">{fmtDate(s.date)}</td>
                      <td className="cat-mono">{fmtTime(s.time)}</td>
                      <td>{roomById[s.roomId]?.name}</td>
                      <td><Badge status={req?.status || s.status} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )
        )}

        {tab === "panel" && (
          db.schedules.length === 0 ? <EmptyState text="No panel assignments yet." /> : (
            <table className="cat-table">
              <thead><tr><th>Project</th><th>Date</th><th>Chair</th><th>Panel members</th><th>Adviser</th></tr></thead>
              <tbody>
                {db.schedules.map((s) => {
                  const req = db.requests.find((r) => r.id === s.requestId);
                  return (
                    <tr key={s.id}>
                      <td>{req ? projectById[req.projectId]?.title : "—"}</td>
                      <td className="cat-mono">{fmtDate(s.date)}</td>
                      <td>{userById[s.chairId]?.name}</td>
                      <td>{s.panelIds.map((id) => userById[id]?.name).join(", ")}</td>
                      <td>{userById[s.adviserId]?.name}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )
        )}

        {tab === "status" && (
          <table className="cat-table">
            <thead><tr><th>Project</th><th>Students</th><th>Adviser</th><th>Latest request</th><th>Status</th></tr></thead>
            <tbody>
              {db.projects.map((p) => {
                const reqs = db.requests.filter((r) => r.projectId === p.id);
                const latest = reqs.sort((a, b) => b.createdAt - a.createdAt)[0];
                return (
                  <tr key={p.id}>
                    <td style={{ maxWidth: 240 }}>{p.title}</td>
                    <td style={{ maxWidth: 200 }}>{projectStudentNames(p, userById)}</td>
                    <td>{userById[p.adviserId]?.name}</td>
                    <td>{latest ? `${latest.type} defense` : "No request yet"}</td>
                    <td>{latest ? <Badge status={latest.status} /> : <span className="cat-badge" style={{ background: "#eee", color: "#555" }}>No activity</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}

        {tab === "evaluation" && (
          evaluationData.length === 0 ? <EmptyState text="No scheduled defenses to report yet." /> : (
            <div>
              <ReportActions fileName="catalist-admin-evaluation-report.csv" headers={["Project", "Date", "Time", "Panel member", "Score", "Recommendation", "Comments", "Submitted", "Release status"]} rows={evaluationRows} />
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {evaluationData.map(({ schedule, project, progress }) => (
                  <section key={schedule.id} className="cat-card">
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 12 }}>
                      <div><strong>{project?.title || "Defense"}</strong><p className="cat-mono" style={{ color: "var(--muted)", fontSize: 11, margin: "4px 0 0" }}>{fmtDate(schedule.date)} · {fmtTime(schedule.time)}</p></div>
                      <span className="cat-badge" style={{ background: progress.allComplete ? "var(--success-soft)" : "var(--accent-soft)", color: progress.allComplete ? "var(--success)" : "var(--accent-dark)" }}>{progress.completedCount} / {progress.requiredCount} submitted</span>
                    </div>
                    <table className="cat-table">
                      <thead><tr><th>Panel member</th><th>Score</th><th>Recommendation</th><th>Comments</th></tr></thead>
                      <tbody>
                        {progress.requiredIds.map((evaluatorId) => {
                          const evaluation = progress.evaluations.find((item) => item.evaluatorId === evaluatorId);
                          return <tr key={evaluatorId}><td>{userById[evaluatorId]?.name || "Panel member"}{evaluatorId === schedule.chairId ? " · Chair" : ""}</td><td className="cat-mono">{evaluation ? `${evaluation.score} / 100` : "Pending"}</td><td>{evaluation?.recommendation || "—"}</td><td>{evaluation?.comments || "—"}</td></tr>;
                        })}
                      </tbody>
                    </table>
                    <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "10px 0 0" }}>{progress.average === null ? "No submissions yet." : `Current average: ${progress.average} / 100.`} {!progress.allComplete && "Student results stay hidden until every panel member submits."}</p>
                  </section>
                ))}
              </div>
            </div>
          )
        )}

      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ADVISER pages
// ---------------------------------------------------------------------------
function AdviserDashboard({ db, currentUser, setView }) {t
  const myProjects = db.projects.filter((p) => p.adviserId === currentUser.id);
  const mySchedules = db.schedules.filter((s) => s.adviserId === currentUser.id && s.status !== "cancelled");
  return (
    <div>
      <PageHeader title={`Welcome, ${currentUser.name}`} subtitle="Your advisees and their defense progress." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14, marginBottom: 20 }}>
        <StatCard label="Advisees" value={myProjects.length} />
        <StatCard label="Upcoming defenses" value={mySchedules.length} />
      </div>
      <div className="cat-card">
        <p className="cat-label" style={{ marginBottom: 12 }}>Your projects</p>
        {myProjects.length === 0 ? <EmptyState text="No advisees assigned yet." /> : myProjects.map((p) => {
          const req = db.requests.filter((r) => r.projectId === p.id).sort((a, b) => b.createdAt - a.createdAt)[0];
          return (
            <div key={p.id} style={{ padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontWeight: 600, fontSize: 13.5 }}>{p.title}</span>
                <button className="cat-btn cat-btn-ghost" style={{ padding: "4px 10px", fontSize: 11.5 }} onClick={() => setView("advisees")}>Details</button>
              </div>
              {req ? <PipelineStepper status={req.status} /> : <span style={{ fontSize: 12.5, color: "var(--muted)" }}>No defense request submitted yet.</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AdviserAdvisees({ db, currentUser }) {
  const { userById } = useLookups(db);
  const now = useCurrentTime();
  const myProjects = db.projects.filter((p) => p.adviserId === currentUser.id);

  return (
    <div>
      <PageHeader title="My advisees" subtitle="Projects you are advising." />
      {myProjects.length === 0 ? <div className="cat-card"><EmptyState text="No advisees assigned yet." /></div> : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {myProjects.map((p) => {
            const req = db.requests.filter((r) => r.projectId === p.id).sort((a, b) => b.createdAt - a.createdAt)[0];
            const schedule = req ? db.schedules.filter((item) => item.requestId === req.id && item.status !== "cancelled").sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))[0] : null;
            return (
              <div key={p.id} className="cat-card">
                <p style={{ fontWeight: 700, fontSize: 14.5, margin: "0 0 6px" }}>{p.title}</p>
                <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "0 0 14px" }}>Students: {projectStudentNames(p, userById)}</p>
                <DeliveryTracker request={req} schedule={schedule} progress={schedule ? getEvaluationProgress(db, schedule) : null} now={now} />
              </div>
            );
          })}

        </div>
      )}
    </div>
  );
}

function AdviserSchedules({ db, currentUser, persist, showToast }) {
  const { projectById, roomById, userById } = useLookups(db);
  const mine = db.schedules.filter((s) => s.adviserId === currentUser.id && s.status !== "cancelled");
  const [remarksDraft, setRemarksDraft] = useState({});

  function saveRemarks(scheduleId) {
    const text = remarksDraft[scheduleId];
    if (text === undefined) return;
    persist({ ...db, schedules: db.schedules.map((s) => (s.id === scheduleId ? { ...s, adviserRemarks: text } : s)) });
    showToast("Remarks saved.");
  }

  return (
    <div>
      <PageHeader title="Defense schedules" subtitle="Schedules for the projects you advise." />
      {mine.length === 0 ? <div className="cat-card"><EmptyState text="No scheduled defenses yet." /></div> : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {mine.map((s) => {
            const req = db.requests.find((r) => r.id === s.requestId);
            const proj = req ? projectById[req.projectId] : null;
            return (
              <div key={s.id} className="cat-card">
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <p style={{ fontWeight: 700, fontSize: 14, margin: 0 }}>{proj?.title}</p>
                  <Badge status={req?.status} />
                </div>
                <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "0 0 12px" }}>
                  {fmtDate(s.date)} · {fmtTime(s.time)} · {roomById[s.roomId]?.name} · Chair: {userById[s.chairId]?.name} · Panel: {s.panelIds.map((id) => userById[id]?.name).join(", ")}
                </p>
                <label className="cat-label">Remarks (optional)</label>
                <textarea className="cat-textarea" rows={2} defaultValue={s.adviserRemarks || ""} onChange={(e) => setRemarksDraft((d) => ({ ...d, [s.id]: e.target.value }))} style={{ marginBottom: 8 }} />
                <button className="cat-btn cat-btn-ghost" style={{ fontSize: 12 }} onClick={() => saveRemarks(s.id)}>Save remarks</button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// PANEL pages
// ---------------------------------------------------------------------------
function panelAssignedSchedules(db, userId) {
  return db.schedules.filter((s) => s.status !== "cancelled" && (s.chairId === userId || s.panelIds.includes(userId)));
}

function PanelDashboard({ db, currentUser, setView }) {
  const now = useCurrentTime();
  const assigned = panelAssignedSchedules(db, currentUser.id);
  const pendingEval = assigned.filter((s) => !db.evaluations.some((e) => e.scheduleId === s.id && e.evaluatorId === currentUser.id) && isEvaluationOpen(s, now));

  return (
    <div>
      <PageHeader title={`Welcome, ${currentUser.name}`} subtitle="Your assigned defenses and pending evaluations." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14, marginBottom: 20 }}>
        <StatCard label="Assigned defenses" value={assigned.length} />
        <StatCard label="Evaluations pending" value={pendingEval.length} highlight={pendingEval.length > 0} />
      </div>
      <div className="cat-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <p className="cat-label" style={{ margin: 0 }}>Next up</p>
          <button className="cat-btn cat-btn-ghost" style={{ fontSize: 12 }} onClick={() => setView("assigned")}>View all</button>
        </div>
        {assigned.length === 0 ? <EmptyState text="No defenses assigned yet." /> : (
          [...assigned].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 4).map((schedule) => {
            const request = db.requests.find((item) => item.id === schedule.requestId);
            const project = request ? db.projects.find((item) => item.id === request.projectId) : null;
            const progress = getEvaluationProgress(db, schedule);
            return (
              <div key={schedule.id} style={{ padding: "11px 0", borderBottom: "1px solid var(--border)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
                  <strong style={{ fontSize: 13 }}>{project?.title || "Defense"}</strong>
                  {schedule.chairId === currentUser.id && <span className="cat-badge" style={{ background: "#DDE3F6", color: "#2B3570" }}>Chair</span>}
                </div>
                <DeliveryTracker request={request} schedule={schedule} progress={progress} now={now} />
              </div>
            );
          })
        )}

      </div>
    </div>
  );
}

function PanelAssigned({ db, currentUser }) {
  const { projectById, roomById, userById } = useLookups(db);
  const assigned = panelAssignedSchedules(db, currentUser.id);
  return (
    <div>
      <PageHeader title="Assigned defenses" subtitle="All defenses where you are chair or panel member." />
      {assigned.length === 0 ? <div className="cat-card"><EmptyState text="No defenses assigned yet." /></div> : (
        <div className="cat-card">
          <table className="cat-table">
            <thead><tr><th>Project</th><th>Date</th><th>Time</th><th>Room</th><th>Role</th><th>Evaluation</th></tr></thead>
            <tbody>
              {assigned.map((s) => {
                const req = db.requests.find((r) => r.id === s.requestId);
                const proj = req ? projectById[req.projectId] : null;
                const done = db.evaluations.some((e) => e.scheduleId === s.id && e.evaluatorId === currentUser.id);
                return (
                  <tr key={s.id}>
                    <td>{proj?.title}</td>
                    <td className="cat-mono">{fmtDate(s.date)}</td>
                    <td className="cat-mono">{fmtTime(s.time)}</td>
                    <td>{roomById[s.roomId]?.name}</td>
                    <td>{s.chairId === currentUser.id ? "Chairperson" : "Panel member"}</td>
                    <td>{done ? <span className="cat-badge" style={{ background: "#E1F3EA", color: "#1F6E48" }}>Submitted</span> : <span className="cat-badge" style={{ background: "#FCEBD1", color: "#7A4A0A" }}>Pending</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function PanelEvaluate({ db, currentUser, persist, showToast }) {
  const { projectById } = useLookups(db);
  const now = useCurrentTime();
  const assigned = panelAssignedSchedules(db, currentUser.id);
  const toEvaluate = assigned.filter((s) => !db.evaluations.some((e) => e.scheduleId === s.id && e.evaluatorId === currentUser.id));

  const [active, setActive] = useState(null);
  const [score, setScore] = useState(85);
  const [recommendation, setRecommendation] = useState("Pass");
  const [comments, setComments] = useState("");

  function submit() {
    if (!active) return;
    if (!isEvaluationOpen(active, Date.now())) { showToast(`Evaluation opens at ${fmtDate(active.date)} · ${fmtTime(active.time)}.`, "error"); return; }
    if (score === "" || Number(score) < 0 || Number(score) > 100) { showToast("Enter a score between 0 and 100.", "error"); return; }
    const newEval = { id: uid("ev"), scheduleId: active.id, evaluatorId: currentUser.id, score: Number(score), recommendation, comments: comments.trim(), submittedAt: new Date().toISOString() };
    let newDb = { ...db, evaluations: [...db.evaluations, newEval] };

      const required = [...new Set([active.chairId, ...(active.panelIds || [])].filter(Boolean))];

      const submittedEvaluations = [...db.evaluations.filter((e) => e.scheduleId === active.id), newEval];
      const submittedIds = new Set(submittedEvaluations.map((evaluation) => evaluation.evaluatorId));
      const allDone = required.every((id) => submittedIds.has(id));
      const revisionsRequired = submittedEvaluations.some((evaluation) => ["Minor revisions", "Major revisions"].includes(evaluation.recommendation));
      if (allDone) {
        newDb = {
          ...newDb,
          schedules: newDb.schedules.map((s) => (s.id === active.id ? { ...s, status: "completed" } : s)),
          requests: newDb.requests.map((r) => (r.id === active.requestId ? { ...r, status: revisionsRequired ? "revision_required" : "completed" } : r))
        };
      }

    persist(newDb);
    showToast(allDone ? "Evaluation submitted. All panel scores are in." : "Evaluation submitted.");
    setActive(null);
    setScore(85);
    setRecommendation("Pass");
    setComments("");
  }

  return (
    <div>
      <PageHeader title="Submit evaluation" subtitle="Scoring unlocks only when the scheduled defense date and time arrives." />
      {toEvaluate.length === 0 ? <div className="cat-card"><EmptyState text="No outstanding evaluations. New assignments will appear here." /></div> : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {toEvaluate.map((s) => {
            const req = db.requests.find((r) => r.id === s.requestId);
            const proj = req ? projectById[req.projectId] : null;
            const progress = getEvaluationProgress(db, s);
            const open = isEvaluationOpen(s, now);
            return (
              <div key={s.id} className="cat-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 14, margin: "0 0 3px" }}>{proj?.title}</p>
                    <p className="cat-mono" style={{ fontSize: 12, color: "var(--muted)", margin: 0 }}>{fmtDate(s.date)} · {fmtTime(s.time)}</p>
                  </div>
                  <button type="button" className="cat-btn cat-btn-primary" disabled={!open} onClick={() => setActive(s)}>{open ? "Evaluate" : "Opens at scheduled time"}</button>
                </div>
                <DeliveryTracker request={req} schedule={s} progress={progress} now={now} />
              </div>
            );
          })}
        </div>
      )}


      {active && (
        <Modal title="Submit evaluation" onClose={() => setActive(null)}>
          <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 0, marginBottom: 16 }}>
            {projectById[db.requests.find((r) => r.id === active.requestId)?.projectId]?.title}
          </p>
          <label className="cat-label">Score (0–100)</label>
          <input className="cat-input" type="number" min="0" max="100" value={score} onChange={(e) => setScore(e.target.value)} style={{ marginBottom: 12 }} />
          <label className="cat-label">Recommendation</label>
          <select className="cat-select" value={recommendation} onChange={(e) => setRecommendation(e.target.value)} style={{ marginBottom: 12 }}>
            <option>Pass</option>
            <option>Minor revisions</option>
            <option>Major revisions</option>
            <option>Fail</option>
          </select>
          <label className="cat-label">Comments</label>
          <textarea className="cat-textarea" rows={3} value={comments} onChange={(e) => setComments(e.target.value)} style={{ marginBottom: 18 }} placeholder="Optional feedback for the group" />
          <button className="cat-btn cat-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={submit}>Submit evaluation</button>
        </Modal>
      )}
    </div>
  );
}

function PanelSummary({ db, currentUser }) {
  const { projectById, userById } = useLookups(db);
  const now = useCurrentTime();
  const assigned = panelAssignedSchedules(db, currentUser.id);
  const reportRows = assigned.flatMap((schedule) => {
    const request = db.requests.find((item) => item.id === schedule.requestId);
    const progress = getEvaluationProgress(db, schedule);
    return progress.requiredIds.map((evaluatorId) => {
      const evaluation = progress.evaluations.find((item) => item.evaluatorId === evaluatorId);
      return [
        request ? projectById[request.projectId]?.title : "",
        fmtDate(schedule.date),
        fmtTime(schedule.time),
        userById[evaluatorId]?.name || "Panel member",
        evaluation ? evaluation.score : "Pending",
        evaluation?.recommendation || "",
        evaluation?.comments || "",
        progress.allComplete ? "Complete" : "Awaiting panel"
      ];
    });
  });

  return (
    <div>
      <PageHeader title="Evaluation summaries" subtitle="Panel-wide evaluation progress and submitted feedback for your assigned defenses." />
      {assigned.length > 0 && <ReportActions fileName="catalist-panel-evaluation-summary.csv" headers={["Project", "Date", "Time", "Panel member", "Score", "Recommendation", "Comments", "Release status"]} rows={reportRows} />}
      {assigned.length === 0 ? <div className="cat-card"><EmptyState text="No assigned defenses to summarize." /></div> : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {assigned.map((schedule) => {
            const request = db.requests.find((item) => item.id === schedule.requestId);
            const project = request ? projectById[request.projectId] : null;
            const progress = getEvaluationProgress(db, schedule);
            return (
              <section key={schedule.id} className="cat-card">
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 12 }}>
                  <div><strong>{project?.title || "Defense"}</strong><p className="cat-mono" style={{ color: "var(--muted)", fontSize: 11, margin: "4px 0 0" }}>{fmtDate(schedule.date)} · {fmtTime(schedule.time)}</p></div>
                  <span className="cat-badge" style={{ background: progress.allComplete ? "var(--success-soft)" : "var(--accent-soft)", color: progress.allComplete ? "var(--success)" : "var(--accent-dark)" }}>{progress.completedCount} / {progress.requiredCount} submitted</span>
                </div>
                <DeliveryTracker request={request} schedule={schedule} progress={progress} now={now} />
                <div style={{ overflowX: "auto", marginTop: 12 }}>
                  <table className="cat-table">
                    <thead><tr><th>Panel member</th><th>Score</th><th>Recommendation</th><th>Comments</th></tr></thead>
                    <tbody>
                      {progress.requiredIds.map((evaluatorId) => {
                        const evaluation = progress.evaluations.find((item) => item.evaluatorId === evaluatorId);
                        return <tr key={evaluatorId}><td>{userById[evaluatorId]?.name || "Panel member"}{evaluatorId === schedule.chairId ? " · Chair" : ""}</td><td className="cat-mono">{evaluation ? `${evaluation.score} / 100` : "Pending"}</td><td>{evaluation?.recommendation || "—"}</td><td>{evaluation?.comments || "—"}</td></tr>;
                      })}
                    </tbody>
                  </table>
                </div>
                {progress.average !== null && <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "10px 0 0" }}>Panel average: <strong style={{ color: "var(--ink)" }}>{progress.average} / 100</strong>{!progress.allComplete && " · Results remain unreleased to students until everyone submits."}</p>}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// STUDENT pages
// ---------------------------------------------------------------------------
function myProjects(db, currentUser) {
  return db.projects.filter((project) => project.studentIds?.includes(currentUser.id));
}

function myProject(db, currentUser) {
  return myProjects(db, currentUser)[0];
}

function StudentDashboard({ db, currentUser, setView }) {
  const now = useCurrentTime();
  const projects = myProjects(db, currentUser);

  return (
    <div>
      <PageHeader title={`Welcome, ${currentUser.name}`} subtitle="Track your thesis or capstone defense progress." />
      {projects.length === 0 ? (
        <div className="cat-card"><EmptyState text="You're not linked to a project yet. Ask your adviser/admin to add you." /></div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {projects.some((project) => !db.requests.some((request) => request.projectId === project.id)) && (
            <div><button className="cat-btn cat-btn-accent" onClick={() => setView("request")}>Submit a defense request</button></div>
          )}
          {projects.map((project) => {
            const req = db.requests.filter((request) => request.projectId === project.id).sort((a, b) => b.createdAt - a.createdAt)[0] || null;
            const schedule = req ? db.schedules.filter((item) => item.requestId === req.id && item.status !== "cancelled").sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))[0] : null;

            return (
              <section key={project.id}>
                <div className="cat-card" style={{ marginBottom: 10 }}>
                  <p style={{ fontWeight: 700, fontSize: 15, margin: "0 0 4px" }}>{project.title}</p>
                  <p style={{ fontSize: 12.5, color: "var(--muted)", margin: 0 }}>Adviser: {db.users.find((user) => user.id === project.adviserId)?.name || "Not assigned"}</p>
                </div>
                <div className="cat-card">
                  <DeliveryTracker request={req} schedule={schedule} progress={schedule ? getEvaluationProgress(db, schedule) : null} now={now} />
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

function StudentProject({ db, currentUser }) {
  const { userById } = useLookups(db);
  const projects = myProjects(db, currentUser);
  return (
    <div>
      <PageHeader title={projects.length === 1 ? "My project" : "My projects"} />
      {projects.length === 0 ? <div className="cat-card"><EmptyState text="You're not linked to a project yet." /></div> : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {projects.map((project) => (
            <section key={project.id} className="cat-card">
              <p style={{ fontWeight: 700, fontSize: 16, margin: "0 0 12px" }}>{project.title}</p>
              <table className="cat-table">
                <tbody>
                  <tr><td style={{ color: "var(--muted)", width: 140 }}>Team members</td><td>{projectStudentNames(project, userById)}</td></tr>
                  <tr><td style={{ color: "var(--muted)" }}>Adviser</td><td>{userById[project.adviserId]?.name || "Not assigned"}</td></tr>
                  <tr><td style={{ color: "var(--muted)" }}>Status</td><td style={{ textTransform: "capitalize" }}>{project.status}</td></tr>
                </tbody>
              </table>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

const MAX_MANUSCRIPT_BYTES = 2 * 1024 * 1024;

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("The selected file could not be read."));
    reader.readAsDataURL(file);
  });
}

function validManuscriptFile(file, showToast) {
  if (!file) return false;
  const extension = file.name.toLowerCase().split(".").pop();
  if (!["pdf", "docx"].includes(extension)) {
    showToast("Upload a PDF or DOCX manuscript.", "error");
    return false;
  }
  if (file.size > MAX_MANUSCRIPT_BYTES) {
    showToast("Manuscript must be 2 MB or smaller.", "error");
    return false;
  }
  return true;
}

function ManuscriptsPage({ db, currentUser, role, persist, showToast }) {
  const [uploadingProjectId, setUploadingProjectId] = useState(null);
  const { userById } = useLookups(db);
  const ownProjects = role === "student" ? myProjects(db, currentUser) : [];
  const assignedProjectIds = new Set(
    role === "panel"
      ? panelAssignedSchedules(db, currentUser.id)
          .map((schedule) => db.requests.find((request) => request.id === schedule.requestId)?.projectId)
          .filter(Boolean)
      : []
  );
  const visibleProjects = role === "adviser"
    ? db.projects
    : role === "panel"
      ? db.projects.filter((project) => assignedProjectIds.has(project.id))
      : ownProjects;

  async function uploadStudentManuscript(project, file) {
    if (!validManuscriptFile(file, showToast)) return;
    const existing = db.manuscripts.find((item) => item.projectId === project.id);
    if (existing && !window.confirm("Replace the current manuscript with this file?")) return;
    setUploadingProjectId(project.id);
    try {
      const contentDataUrl = await readFileAsDataUrl(file);
      const manuscript = {
        ...(existing || {}),
        id: existing?.id || uid("manuscript"),
        projectId: project.id,
        fileName: file.name,
        contentType: file.type || "application/octet-stream",
        size: file.size,
        contentDataUrl,
        version: (existing?.version || 0) + 1,
        uploadedBy: currentUser.id,
        uploadedAt: new Date().toISOString(),
        revisions: existing?.revisions || []
      };
      const saved = await persist({
        ...db,
        manuscripts: existing
          ? db.manuscripts.map((item) => item.id === existing.id ? manuscript : item)
          : [...db.manuscripts, manuscript]
      });
      if (saved) showToast(`Manuscript ${existing ? "replaced" : "submitted"} for ${project.title}.`);
    } catch (error) {
      showToast(error.message || "The manuscript could not be uploaded.", "error");
    } finally {
      setUploadingProjectId(null);
    }
  }

  async function removeManuscript(projectId) {
    if (!window.confirm("Remove this manuscript and its revision notes?")) return;
    await persist({ ...db, manuscripts: db.manuscripts.filter((item) => item.projectId !== projectId) });
  }

  async function addPanelRevision(projectId, note, file) {
    const existing = db.manuscripts.find((item) => item.projectId === projectId);
    if (!existing || (!note.trim() && !file)) {
      showToast("Add revision notes or attach a revised manuscript.", "error");
      return false;
    }
    if (file && !validManuscriptFile(file, showToast)) return false;
    try {
      const contentDataUrl = file ? await readFileAsDataUrl(file) : existing.contentDataUrl;
      const revision = {
        id: uid("revision"),
        authorId: currentUser.id,
        note: note.trim() || "Revised manuscript attached.",
        fileName: file?.name || null,
        createdAt: new Date().toISOString()
      };
      return await persist({
        ...db,
        manuscripts: db.manuscripts.map((item) => item.id === existing.id ? {
          ...item,
          fileName: file?.name || item.fileName,
          contentType: file?.type || item.contentType,
          size: file?.size ?? item.size,
          uploadedBy: file ? currentUser.id : item.uploadedBy,
          uploadedAt: file ? new Date().toISOString() : item.uploadedAt,
          contentDataUrl,
          version: file ? (item.version || 1) + 1 : item.version,
          revisions: [...(item.revisions || []), revision]
        } : item)
      });
    } catch (error) {
      showToast(error.message || "The panel revision could not be saved.", "error");
      return false;
    }
  }

  return (
    <div>
      <PageHeader
        title={role === "student" ? "My manuscript" : "Manuscripts"}
        subtitle={role === "student"
          ? "Upload or replace your group manuscript, and review panel feedback."
          : role === "panel"
            ? "Review manuscripts for defenses assigned to you and leave revision feedback."
            : "View manuscript submissions and panel revisions across all project groups."}
      />
      {visibleProjects.length === 0 ? (
        <div className="cat-card"><EmptyState text={role === "panel" ? "No manuscripts are available for your assigned defenses." : "You are not linked to a project yet."} /></div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {visibleProjects.map((project) => {
            const manuscript = db.manuscripts.find((item) => item.projectId === project.id);
            return (
              <ManuscriptCard
                key={project.id}
                project={project}
                manuscript={manuscript}
                role={role}
                userById={userById}
                uploading={uploadingProjectId === project.id}
                onStudentUpload={(file) => uploadStudentManuscript(project, file)}
                onRemove={() => removeManuscript(project.id)}
                onPanelRevision={(note, file) => addPanelRevision(project.id, note, file)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

function ManuscriptCard({ project, manuscript, role, userById, uploading, onStudentUpload, onRemove, onPanelRevision, showToast }) {
  const [revisionNote, setRevisionNote] = useState("");
  const [revisionFile, setRevisionFile] = useState(null);
  const [savingRevision, setSavingRevision] = useState(false);
  const editableByStudent = role === "student";
  const editableByPanel = role === "panel";

  async function submitRevision() {
    setSavingRevision(true);
    const saved = await onPanelRevision(revisionNote, revisionFile);
    if (saved) {
      setRevisionNote("");
      setRevisionFile(null);
      const input = document.getElementById(`revision-file-${project.id}`);
      if (input) input.value = "";
    }
    setSavingRevision(false);
  }

  return (
    <section className="cat-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }}>
        <div>
          <h2 className="cat-disp" style={{ fontSize: 16, margin: "0 0 5px" }}>{project.title}</h2>
          <p style={{ color: "var(--muted)", fontSize: 12.5, margin: 0 }}>
            {project.studentIds.map((id) => userById[id]?.name || "Student").join(", ")}
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          {role === "student" && (
            <span className="cat-badge" style={{ background: manuscript ? "var(--success-soft)" : "var(--surface)", color: manuscript ? "var(--success)" : "var(--muted)" }}>
              {manuscript ? "Submitted" : "Not submitted"}
            </span>
          )}
          {manuscript && <span className="cat-badge" style={{ background: "var(--success-soft)", color: "var(--success)" }}>Version {manuscript.version || 1}</span>}
        </div>
      </div>

      {manuscript ? (
        <div style={{ marginTop: 16, padding: 14, border: "1px solid var(--border)", borderRadius: 10, background: "var(--surface)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <div style={{ minWidth: 0 }}>
              <strong style={{ display: "block", overflowWrap: "anywhere", fontSize: 13.5 }}>{manuscript.fileName}</strong>
              <span style={{ color: "var(--muted)", fontSize: 11.5 }}>
                Uploaded by {userById[manuscript.uploadedBy]?.name || "Project student"} · {new Date(manuscript.uploadedAt).toLocaleDateString()}
              </span>
            </div>
            <a className="cat-btn cat-btn-ghost" href={manuscript.contentDataUrl} download={manuscript.fileName} style={{ textDecoration: "none" }}>
              <Download size={14} aria-hidden="true" /> Download
            </a>
          </div>
          {editableByStudent && (
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginTop: 14 }}>
              <label className="cat-btn cat-btn-ghost" style={{ cursor: uploading ? "wait" : "pointer" }}>
                <Upload size={14} aria-hidden="true" /> {uploading ? "Uploading…" : "Replace manuscript"}
                <input type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" disabled={uploading} onChange={(event) => { const file = event.target.files?.[0]; if (file) onStudentUpload(file); event.target.value = ""; }} style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)" }} aria-label={`Replace manuscript for ${project.title}`} />
              </label>
              <button type="button" className="cat-btn cat-btn-danger" onClick={onRemove}><Trash2 size={14} aria-hidden="true" /> Drop manuscript</button>
            </div>
          )}
          {editableByPanel && (
            <div style={{ borderTop: "1px solid var(--border)", marginTop: 14, paddingTop: 14 }}>
              <label className="cat-label" htmlFor={`revision-note-${project.id}`}>Panel revision notes</label>
              <textarea id={`revision-note-${project.id}`} className="cat-textarea" rows={3} value={revisionNote} onChange={(event) => setRevisionNote(event.target.value)} placeholder="Describe the changes the group should make." style={{ marginBottom: 10 }} />
              <label className="cat-label" htmlFor={`revision-file-${project.id}`}>Optional revised manuscript (PDF or DOCX)</label>
              <input id={`revision-file-${project.id}`} className="cat-input" type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(event) => setRevisionFile(event.target.files?.[0] || null)} style={{ marginBottom: 10 }} />
              <button type="button" className="cat-btn cat-btn-primary" disabled={savingRevision} onClick={submitRevision}>{savingRevision ? "Saving…" : "Save panel revision"}</button>
            </div>
          )}
          {(manuscript.revisions || []).length > 0 && (
            <div style={{ borderTop: "1px solid var(--border)", marginTop: 14, paddingTop: 12 }}>
              <p className="cat-label" style={{ marginBottom: 8 }}>Revision history</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                {[...manuscript.revisions].reverse().map((revision) => (
                  <div key={revision.id} style={{ padding: "10px 12px", borderRadius: 8, background: "var(--card)" }}>
                    <strong style={{ fontSize: 12.5 }}>{userById[revision.authorId]?.name || "Panel member"}</strong>
                    <span style={{ color: "var(--muted)", fontSize: 11.5 }}> · {new Date(revision.createdAt).toLocaleString()}</span>
                    <p style={{ fontSize: 13, lineHeight: 1.55, margin: "5px 0 0", whiteSpace: "pre-wrap" }}>{revision.note}</p>
                    {revision.fileName && <p style={{ color: "var(--muted)", fontSize: 11.5, margin: "5px 0 0" }}>Attached revised copy: {revision.fileName}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div style={{ marginTop: 14, padding: 16, border: "1px dashed var(--border)", borderRadius: 10 }}>
          <p style={{ margin: "0 0 12px", color: "var(--muted)", fontSize: 13 }}>{editableByStudent ? "No manuscript has been submitted for this group yet." : "No manuscript has been submitted for this group yet."}</p>
          {editableByStudent && (
            <label className="cat-btn cat-btn-primary" style={{ cursor: uploading ? "wait" : "pointer" }}>
              <Upload size={14} aria-hidden="true" /> {uploading ? "Uploading…" : "Add manuscript"}
              <input type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" disabled={uploading} onChange={(event) => { const file = event.target.files?.[0]; if (file) onStudentUpload(file); event.target.value = ""; }} style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)" }} aria-label={`Add manuscript for ${project.title}`} />
            </label>
          )}
        </div>
      )}
    </section>
  );
}

function StudentRequest({ db, currentUser, persist, showToast, setView }) {
  const projects = myProjects(db, currentUser);
  const [selectedProjectId, setSelectedProjectId] = useState(() => projects[0]?.id || "");
  const project = projects.find((item) => item.id === selectedProjectId) || projects[0];
  const activeReq = project ? db.requests.find((r) => r.projectId === project.id && ["pending", "approved", "scheduled", "completed", "revision_required"].includes(r.status)) : null;

  const [type, setType] = useState("Proposal");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  async function submit() {
    if (!date || !time) { showToast("Choose a preferred date and time.", "error"); return; }
    const newReq = { id: uid("req"), projectId: project.id, type, preferredDate: date, preferredTime: time, notes: notes.trim(), status: "pending", createdAt: Date.now() };
    const saved = await persist({ ...db, requests: [...db.requests, newReq] });
    if (!saved) return;
    showToast("Defense request submitted. Continue to your manuscript.");
    setDate(""); setTime(""); setNotes("");
    setView("manuscripts");
  }

  if (!project) return (
    <div style={{ width: "100%", maxWidth: 480, margin: "0 auto" }}>
      <PageHeader title="Submit request" />
      <div className="cat-card"><EmptyState text="You're not linked to a project yet." /></div>
    </div>
  );

  return (
    <div style={{ width: "100%", maxWidth: 480, margin: "0 auto" }}>
      <PageHeader title="Submit defense request" />
      {projects.length > 1 && (
        <div className="cat-card" style={{ marginBottom: 12 }}>
          <label className="cat-label" htmlFor="request-project">Project</label>
          <select id="request-project" className="cat-select" value={project.id} onChange={(event) => setSelectedProjectId(event.target.value)}>
            {projects.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
        </div>
      )}
      {activeReq ? (
        <div className="cat-card">
          {activeReq.status === "scheduled" && (
            <div role="note" style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 14, padding: "12px 14px", borderRadius: 10, border: "1px solid var(--accent)", background: "var(--accent-soft)", color: "var(--ink)", fontSize: 14, lineHeight: 1.55 }}>
              <AlertTriangle size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: 1, color: "var(--accent-dark)" }} />
              <span>A defense is already scheduled for this project. You can&apos;t submit another request to reschedule here; contact your adviser or admin to request a schedule change.</span>
            </div>
          )}
          <p style={{ margin: "0 0 10px", fontSize: 14.5 }}>You already have an active request for this project.</p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <Badge status={activeReq.status} />
            <button type="button" className="cat-btn cat-btn-primary" onClick={() => setView("manuscripts")}>Go to manuscript</button>
          </div>
        </div>
      ) : (
        <div className="cat-card">
          <label className="cat-label">Defense type</label>
          <select className="cat-select" value={type} onChange={(e) => setType(e.target.value)} style={{ marginBottom: 12 }}>
            <option>Proposal</option>
            <option>Final</option>
          </select>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <div>
              <label className="cat-label">Preferred date</label>
              <input className="cat-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div>
              <label className="cat-label">Preferred time</label>
              <input className="cat-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
          </div>
          <label className="cat-label">Notes for the adviser/admin (optional)</label>
          <textarea className="cat-textarea" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} style={{ marginBottom: 16 }} />
          <button className="cat-btn cat-btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={submit}>Submit request</button>
        </div>
      )}
    </div>
  );
}

function StudentSchedule({ db, currentUser }) {
  const { roomById, userById } = useLookups(db);
  const project = myProject(db, currentUser);
  const schedule = project ? db.schedules.find((s) => {
    const req = db.requests.find((r) => r.id === s.requestId);
    return req && req.projectId === project.id && s.status !== "cancelled";
  }) : null;

  return (
    <div>
      <PageHeader title="My schedule" />
      {!schedule ? <div className="cat-card"><EmptyState text="No defense has been scheduled yet." /></div> : (
        <div className="cat-card">
          <table className="cat-table">
            <tbody>
              <tr><td style={{ color: "var(--muted)", width: 140 }}>Date</td><td className="cat-mono">{fmtDate(schedule.date)}</td></tr>
              <tr><td style={{ color: "var(--muted)" }}>Time</td><td className="cat-mono">{fmtTime(schedule.time)}</td></tr>
              <tr><td style={{ color: "var(--muted)" }}>Room</td><td>{roomById[schedule.roomId]?.name}</td></tr>
              <tr><td style={{ color: "var(--muted)" }}>Chairperson</td><td>{userById[schedule.chairId]?.name}</td></tr>
              <tr><td style={{ color: "var(--muted)" }}>Panel members</td><td>{schedule.panelIds.map((id) => userById[id]?.name).join(", ")}</td></tr>
              <tr><td style={{ color: "var(--muted)" }}>Adviser</td><td>{userById[schedule.adviserId]?.name}</td></tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function StudentResult({ db, currentUser }) {
  const { userById } = useLookups(db);
  const now = useCurrentTime();
  const project = myProject(db, currentUser);
  const schedule = project ? db.schedules.filter((s) => {
    const req = db.requests.find((r) => r.id === s.requestId);
    return req && req.projectId === project.id && s.status !== "cancelled";
  }).sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))[0] : null;
  const progress = schedule ? getEvaluationProgress(db, schedule) : null;
  const released = Boolean(progress?.allComplete);
  const evals = released ? progress.evaluations.filter((evaluation) => progress.requiredIds.includes(evaluation.evaluatorId)) : [];
  const reportRows = evals.map((evaluation) => [userById[evaluation.evaluatorId]?.name || "Panel member", evaluation.score, evaluation.recommendation, evaluation.comments || ""]);

  return (
    <div>
      <PageHeader title="My result" subtitle="Results are released once every assigned panel member has submitted." />
      {schedule && <div style={{ marginBottom: 14 }}><DeliveryTracker request={db.requests.find((item) => item.id === schedule.requestId)} schedule={schedule} progress={progress} now={now} /></div>}
      {!schedule ? <div className="cat-card"><EmptyState text="No evaluation results yet." /></div> : !released ? (
        <div className="cat-card">
          <p className="cat-label" style={{ marginBottom: 8 }}>Evaluation in progress</p>
          <p style={{ margin: 0, fontSize: 13.5, color: "var(--muted)" }}>{progress.completedCount} of {progress.requiredCount} panel members have submitted. Your group&apos;s evaluation will be visible when all members are finished.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <ReportActions fileName="catalist-student-evaluation-result.csv" headers={["Panel member", "Score", "Recommendation", "Comments"]} rows={reportRows} />
          <div className="cat-card">
            <p className="cat-label" style={{ marginBottom: 8 }}>Panel average</p>
            <div className="cat-disp" style={{ fontSize: 30 }}>{progress.average} / 100</div>
            <p style={{ fontSize: 12, color: "var(--muted)", margin: "4px 0 0" }}>All {progress.requiredCount} panel evaluations are complete.</p>
          </div>
          {evals.map((evaluation) => (
            <div key={evaluation.id} className="cat-card">
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontWeight: 600, fontSize: 13.5 }}>{userById[evaluation.evaluatorId]?.name}</span>
                <span className="cat-mono" style={{ fontSize: 13 }}>{evaluation.score} / 100</span>
              </div>
              <p style={{ fontSize: 12.5, color: "var(--muted)", margin: "0 0 6px" }}>{evaluation.recommendation}</p>
              {evaluation.comments && <p style={{ fontSize: 13, margin: 0 }}>{evaluation.comments}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
