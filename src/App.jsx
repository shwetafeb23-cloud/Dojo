import { useState, useEffect } from "react"
import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, CartesianGrid } from "recharts"
import { Bell, Users, Award, AlertTriangle, CheckCircle, Clock, X, BarChart2, LogOut, Settings, Shield, TrendingUp, Activity, ChevronRight, Plus, Eye, Home, Search, Menu, Star, Zap, FileText, Video, BookOpen, Target, ChevronDown, AlertCircle, UserCheck, Wrench, Filter } from "lucide-react"

/* ─── Design tokens ──────────────────────────────────────────── */
const T = {
  navy: "#0D2137", teal: "#007A8A", ltTeal: "#E6F4F6", mdTeal: "#B2DDE4",
  orange: "#E8640A", ltOrange: "#FFF0E6",
  green: "#15803D", ltGreen: "#DCFCE7",
  amber: "#B45309", ltAmber: "#FEF3C7",
  red: "#B91C1C", ltRed: "#FEE2E2",
  purple: "#6D28D9", ltPurple: "#EDE9FE",
  grey: "#6B7280", ltGrey: "#F9FAFB", mdGrey: "#E5E7EB",
  white: "#FFFFFF", dark: "#111827",
}

/* ─── Mock data ───────────────────────────────────────────────── */
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
const mpTrend = MONTHS.map((m,i)=>({ month:m, Required: 78+Math.round(Math.sin(i)*5), Available: 72+Math.round(Math.cos(i)*6) }))
const defectTrend = MONTHS.map((m,i)=>({ month:m, "All Stations": 28-i+Math.round(Math.random()*4), "CTQ Stations": 14-Math.floor(i/2)+Math.round(Math.random()*3) }))
const trainPlan = MONTHS.map((m,i)=>({ month:m, Plan: 42+Math.round(i*1.5), Actual: 38+Math.round(i*1.3) }))
const attrition = ["Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar"].map((m,i)=>({ month:m, attrition:i===4?3:i===8?2:i===9?1:0 }))

const EMPLOYEES = [
  { id:"E001", name:"Amit Sharma",   code:"EMP001", dept:"IT",      level:"L2", exp:"9Y",  plant:"Plant 1", status:"Active",   skills:[4,3,4,4,3,4,4,4,3,4,4,3], score:44, cert:"Valid",   eval:"Due Jun" },
  { id:"E002", name:"Priya Verma",   code:"EMP002", dept:"HR",      level:"L2", exp:"6Y",  plant:"Plant 1", status:"Active",   skills:[3,3,4,3,4,3,3,3,4,3,4,3], score:41, cert:"Valid",   eval:"Done" },
  { id:"E003", name:"Ravi Kumar",    code:"EMP003", dept:"Finance", level:"L3", exp:"7Y",  plant:"Plant 1", status:"Active",   skills:[2,3,4,2,3,2,4,3,2,3,2,3], score:31, cert:"Expiring",eval:"Due Jul" },
  { id:"E004", name:"Neha Singh",    code:"EMP004", dept:"Mktg",    level:"L1", exp:"4Y",  plant:"Plant 1", status:"Active",   skills:[1,2,2,1,2,1,2,2,1,2,1,2], score:19, cert:"Expired", eval:"Overdue" },
  { id:"E005", name:"Suresh Iyer",   code:"EMP005", dept:"Ops",     level:"L1", exp:"8Y",  plant:"Plant 1", status:"Active",   skills:[4,4,3,4,3,4,3,4,3,3,4,3], score:33, cert:"Valid",   eval:"Done" },
  { id:"E006", name:"Vikram Patel",  code:"EMP006", dept:"Finance", level:"L2", exp:"5Y",  plant:"Plant 2", status:"Active",   skills:[3,3,4,4,3,3,4,4,3,3,3,4], score:40, cert:"Valid",   eval:"Due Aug" },
  { id:"E007", name:"Ananya Nair",   code:"EMP007", dept:"IT",      level:"L3", exp:"9Y",  plant:"Plant 2", status:"Active",   skills:[3,4,3,3,4,3,3,3,4,3,4,3], score:36, cert:"Valid",   eval:"Done" },
  { id:"E008", name:"Manoj Mehta",   code:"EMP008", dept:"Mktg",    level:"L4", exp:"3Y",  plant:"Plant 2", status:"Active",   skills:[3,2,2,4,3,3,2,3,4,3,3,3], score:33, cert:"Expiring",eval:"Due Jul" },
  { id:"E009", name:"Sneha Reddy",   code:"EMP009", dept:"HR",      level:"L1", exp:"10Y", plant:"Plant 2", status:"On Leave", skills:[4,3,3,4,3,4,4,3,3,4,3,3], score:37, cert:"Valid",   eval:"Done" },
  { id:"E010", name:"Rahul Choudh.", code:"EMP010", dept:"Finance", level:"L2", exp:"8Y",  plant:"Plant 2", status:"Training", skills:[1,2,4,2,2,1,2,1,2,2,1,2], score:27, cert:"Expired", eval:"Pending" },
]
const SKILLS = ["Welding","Buffing","Drilling","Milling","Grinding","Painting","Turning","Boring","Broaching","Taping","Shaping","Buffing2"]
const MACHINES = [
  { id:1, name:"CNC Milling M-1",   img:"⚙️", l1:3, l2:5, l3:4, l4:2, status:"Running", critcial:true },
  { id:2, name:"Lathe LT-200",      img:"🔩", l1:2, l2:4, l3:3, l4:1, status:"Idle",    critcial:false },
  { id:3, name:"Hydraulic Press HP",img:"🔧", l1:4, l2:3, l3:2, l4:3, status:"Running", critcial:true },
  { id:4, name:"CNC Router CR-X",   img:"⛏️", l1:2, l2:2, l3:4, l4:2, status:"Maint.",  critcial:false },
]
const ALERTS = [
  { id:1, type:"Certification Expiry", severity:"critical", emp:"Ravi Kumar",    detail:"Process DOJO cert expires in 7 days",       time:"2h ago",  status:"Open" },
  { id:2, type:"Refresh Training",     severity:"critical", emp:"Neha Singh",    detail:"48-day absence — refresh training required", time:"1h ago",  status:"Open" },
  { id:3, type:"Skill Gap",            severity:"warning",  emp:"CTQ Station 3", detail:"Only 1 qualified operator for Welding",      time:"30m ago", status:"Open" },
  { id:4, type:"Evaluation Pending",   severity:"warning",  emp:"Amit Sharma",   detail:"6-month evaluation overdue by 12 days",      time:"3h ago",  status:"Open" },
  { id:5, type:"Manpower Shortage",    severity:"critical", emp:"Line B Shift C",detail:"Zero qualified operators for Boring station", time:"15m ago", status:"Open" },
  { id:6, type:"Multi-Skill Gap",      severity:"info",     emp:"Rahul Choudh.", detail:"Operator certified in only 1 station (min 2)",time:"5h ago",  status:"Open" },
  { id:7, type:"Certification Expiry", severity:"warning",  emp:"Manoj Mehta",   detail:"Safety DOJO cert expires in 28 days",        time:"6h ago",  status:"Ack'd" },
  { id:8, type:"Evaluation Pending",   severity:"info",     emp:"Vikram Patel",  detail:"Annual evaluation due in 14 days",           time:"1d ago",  status:"Ack'd" },
]
const TRAINING_MODULES = [
  { id:1, name:"Know Your Company",    type:"E-Learning", duration:"45 min", status:"Completed", score:88, date:"2024-10-15" },
  { id:2, name:"Safety DOJO",          type:"Scenario",   duration:"60 min", status:"Completed", score:92, date:"2024-10-18" },
  { id:3, name:"Senses DOJO",          type:"Simulation", duration:"75 min", status:"Completed", score:79, date:"2024-10-22" },
  { id:4, name:"Product DOJO",         type:"E-Learning", duration:"50 min", status:"In Progress",score:null, date:null },
  { id:5, name:"Production Rule DOJO", type:"E-Learning", duration:"55 min", status:"Locked",    score:null, date:null },
  { id:6, name:"Process DOJO",         type:"Video+Steps",duration:"90 min", status:"Locked",    score:null, date:null },
]

/* ─── Small reusable components ──────────────────────────────── */
const Badge = ({ label, color, bg }) => (
  <span style={{ padding:"2px 8px", borderRadius:99, fontSize:11, fontWeight:600,
    color: color||T.teal, background: bg||T.ltTeal, display:"inline-block" }}>
    {label}
  </span>
)

const KPICard = ({ label, value, sub, color, bg, icon: Icon }) => (
  <div style={{ background: bg||T.white, borderRadius:12, padding:"16px 20px",
    boxShadow:"0 1px 4px rgba(0,0,0,0.08)", border:`1px solid ${T.mdGrey}`, flex:1, minWidth:140 }}>
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
      <div>
        <div style={{ fontSize:11, color:T.grey, marginBottom:4, fontWeight:500 }}>{label}</div>
        <div style={{ fontSize:28, fontWeight:700, color: color||T.dark }}>{value}</div>
        {sub && <div style={{ fontSize:11, color:T.grey, marginTop:2 }}>{sub}</div>}
      </div>
      {Icon && <div style={{ background:bg==="white"?T.ltTeal:T.white+"22", borderRadius:8, padding:8, display:"flex" }}>
        <Icon size={20} color={color||T.teal} />
      </div>}
    </div>
  </div>
)

const SkillDot = ({ level }) => {
  const cfg = [
    { bg:"#E5E7EB", text:"#9CA3AF", label:"–" },
    { bg:"#FEE2E2", text:"#B91C1C", label:"1" },
    { bg:"#FEF3C7", text:"#B45309", label:"2" },
    { bg:"#DBEAFE", text:"#1D4ED8", label:"3" },
    { bg:"#DCFCE7", text:"#15803D", label:"4" },
  ]
  const c = cfg[level] || cfg[0]
  return (
    <div style={{ width:28, height:28, borderRadius:"50%", background:c.bg,
      color:c.text, fontSize:11, fontWeight:700, display:"flex",
      alignItems:"center", justifyContent:"center", margin:"auto" }}>{c.label}</div>
  )
}

const SeverityBadge = ({ s }) => {
  const map = { critical:[T.red,T.ltRed], warning:[T.amber,T.ltAmber], info:[T.teal,T.ltTeal] }
  const [c,bg] = map[s]||map.info
  return <Badge label={s.toUpperCase()} color={c} bg={bg} />
}

const StatusDot = ({ s }) => {
  const map = { Active:T.green, "On Leave":T.amber, Training:T.teal, Completed:T.green, "In Progress":T.teal, Locked:"#9CA3AF", Open:T.red, "Ack'd":T.amber }
  return <span style={{ display:"inline-flex", alignItems:"center", gap:5, fontSize:12, color:map[s]||T.grey }}>
    <span style={{ width:7, height:7, borderRadius:"50%", background:map[s]||T.grey, display:"inline-block" }} /> {s}
  </span>
}

const SectionTitle = ({ title, sub, action, onAction }) => (
  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:16 }}>
    <div>
      <div style={{ fontSize:18, fontWeight:700, color:T.dark }}>{title}</div>
      {sub && <div style={{ fontSize:13, color:T.grey }}>{sub}</div>}
    </div>
    {action && <button onClick={onAction} style={{ background:T.teal, color:"#fff", border:"none",
      borderRadius:8, padding:"7px 16px", fontSize:13, fontWeight:600, cursor:"pointer" }}>{action}</button>}
  </div>
)

const Card = ({ children, style={} }) => (
  <div style={{ background:T.white, borderRadius:12, padding:20,
    boxShadow:"0 1px 4px rgba(0,0,0,0.07)", border:`1px solid ${T.mdGrey}`, ...style }}>
    {children}
  </div>
)

const Modal = ({ title, onClose, children, width=600 }) => (
  <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.45)", zIndex:1000,
    display:"flex", alignItems:"center", justifyContent:"center" }}
    onClick={onClose}>
    <div style={{ background:T.white, borderRadius:16, width, maxWidth:"95vw",
      maxHeight:"88vh", overflow:"auto", boxShadow:"0 20px 60px rgba(0,0,0,0.2)" }}
      onClick={e=>e.stopPropagation()}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
        padding:"16px 20px", borderBottom:`1px solid ${T.mdGrey}`, position:"sticky", top:0, background:T.white, zIndex:10 }}>
        <span style={{ fontWeight:700, fontSize:16, color:T.dark }}>{title}</span>
        <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", padding:4 }}>
          <X size={18} color={T.grey} />
        </button>
      </div>
      <div style={{ padding:20 }}>{children}</div>
    </div>
  </div>
)

/* ─── Sidebar ─────────────────────────────────────────────────── */
const NAV = [
  { id:"dashboard",  label:"Management Dashboard",  icon:Home },
  { id:"manpower",   label:"Manpower Planning",      icon:Users },
  { id:"skills",     label:"Skill Matrix",           icon:Target },
  { id:"employee",   label:"Employee History Card",  icon:UserCheck },
  { id:"training",   label:"Training Portal",        icon:BookOpen },
  { id:"machines",   label:"Machine Allocation",     icon:Wrench },
  { id:"alerts",     label:"Alerts & Governance",    icon:Bell },
  { id:"evaluation", label:"Evaluation Form",        icon:FileText },
  { id:"qr",         label:"QR Onboarding",          icon:Shield },
]

const Sidebar = ({ active, setActive, role, collapsed, setCollapsed }) => (
  <div style={{ width: collapsed?64:230, minHeight:"100vh", background:T.navy,
    display:"flex", flexDirection:"column", transition:"width .25s ease",
    boxShadow:"3px 0 12px rgba(0,0,0,0.2)", flexShrink:0, zIndex:100 }}>
    {/* Logo */}
    <div style={{ padding:collapsed?"14px 12px":"14px 16px", borderBottom:"1px solid rgba(255,255,255,0.08)",
      display:"flex", alignItems:"center", gap:10 }}>
      <div style={{ width:36, height:36, borderRadius:10, background:T.teal,
        display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
        <Zap size={18} color="#fff" />
      </div>
      {!collapsed && <div>
        <div style={{ color:"#fff", fontWeight:800, fontSize:14, letterSpacing:.5 }}>DOJO 2.0</div>
        <div style={{ color:T.mdTeal||"#B2DDE4", fontSize:10 }}>NLL Academy</div>
      </div>}
      <button onClick={()=>setCollapsed(!collapsed)} style={{ marginLeft:"auto", background:"none",
        border:"none", cursor:"pointer", padding:4, color:"rgba(255,255,255,0.4)" }}>
        <Menu size={16} />
      </button>
    </div>
    {/* Role chip */}
    {!collapsed && <div style={{ margin:"10px 12px", background:"rgba(255,255,255,0.07)",
      borderRadius:8, padding:"7px 12px", display:"flex", alignItems:"center", gap:8 }}>
      <div style={{ width:28, height:28, borderRadius:"50%", background:T.teal,
        display:"flex", alignItems:"center", justifyContent:"center" }}>
        <span style={{ fontSize:13 }}>👤</span>
      </div>
      <div>
        <div style={{ color:"#fff", fontSize:12, fontWeight:600 }}>
          {role==="hr"?"HR Admin":role==="pm"?"Plant Manager":role==="sup"?"Supervisor":"Operator"}
        </div>
        <div style={{ color:"rgba(255,255,255,0.45)", fontSize:10 }}>Plant 1 & 2</div>
      </div>
    </div>}
    {/* Nav items */}
    <nav style={{ flex:1, padding:"8px 0", overflowY:"auto" }}>
      {NAV.map(n => {
        const isActive = active === n.id
        return (
          <button key={n.id} onClick={() => setActive(n.id)}
            style={{ width:"100%", display:"flex", alignItems:"center", gap:10,
              padding: collapsed ? "11px 0" : "10px 16px",
              background: isActive ? "rgba(0,122,138,0.25)" : "none",
              border: "none", cursor:"pointer", textAlign:"left",
              borderLeft: isActive ? `3px solid ${T.teal}` : "3px solid transparent",
              transition:"all .15s", justifyContent: collapsed ? "center" : "flex-start" }}>
            <n.icon size={17} color={isActive ? T.mdTeal||"#5ECFDC" : "rgba(255,255,255,0.45)"} />
            {!collapsed && <span style={{ color: isActive ? "#fff" : "rgba(255,255,255,0.55)",
              fontSize:13, fontWeight: isActive ? 600 : 400 }}>{n.label}</span>}
          </button>
        )
      })}
    </nav>
    {/* Alerts badge */}
    {!collapsed && <div style={{ margin:"0 12px 12px", background:"rgba(184,28,28,0.15)",
      borderRadius:8, padding:"8px 12px", display:"flex", alignItems:"center", gap:8 }}>
      <Bell size={15} color={T.red} />
      <span style={{ color:"#FCA5A5", fontSize:12 }}>5 critical alerts</span>
      <span style={{ marginLeft:"auto", background:T.red, color:"#fff", borderRadius:99,
        fontSize:10, fontWeight:700, padding:"1px 7px" }}>5</span>
    </div>}
  </div>
)

/* ─── Top bar ─────────────────────────────────────────────────── */
const TopBar = ({ title, setScreen }) => (
  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
    padding:"12px 24px", background:T.white, borderBottom:`1px solid ${T.mdGrey}`,
    position:"sticky", top:0, zIndex:50 }}>
    <div>
      <div style={{ fontSize:16, fontWeight:700, color:T.dark }}>{title}</div>
      <div style={{ fontSize:11, color:T.grey }}>DOJO 2.0 Platform · Live Demo</div>
    </div>
    <div style={{ display:"flex", alignItems:"center", gap:12 }}>
      <div style={{ background:T.ltGrey, borderRadius:8, padding:"6px 12px",
        display:"flex", alignItems:"center", gap:6, border:`1px solid ${T.mdGrey}` }}>
        <Search size={14} color={T.grey} />
        <span style={{ fontSize:12, color:T.grey }}>Search...</span>
      </div>
      <div style={{ position:"relative" }}>
        <Bell size={18} color={T.grey} />
        <span style={{ position:"absolute", top:-4, right:-4, background:T.red,
          color:"#fff", borderRadius:99, fontSize:9, fontWeight:700, padding:"1px 4px" }}>5</span>
      </div>
      <button onClick={()=>setScreen('login')} style={{ background:"none", border:"none",
        cursor:"pointer", display:"flex", alignItems:"center", gap:4, color:T.grey, fontSize:12 }}>
        <LogOut size={15} /> Exit Demo
      </button>
    </div>
  </div>
)

/* ══════════════════════════════════════════════════════════════════
   SCREEN 1 — LOGIN
══════════════════════════════════════════════════════════════════ */
const LoginScreen = ({ onLogin }) => {
  const roles = [
    { id:"hr",  label:"HR Admin",       emoji:"👩‍💼", desc:"Full system access, employee management, blacklist" },
    { id:"pm",  label:"Plant Manager",  emoji:"🏭", desc:"Manpower, allocation, skill matrix, evaluations" },
    { id:"sup", label:"Supervisor",     emoji:"👷", desc:"Team training, evaluations, daily deployment" },
    { id:"op",  label:"Operator",       emoji:"⚙️", desc:"Own training portal, history card, assessments" },
  ]
  const [hov, setHov] = useState(null)
  return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(135deg, ${T.navy} 0%, #1A3D5C 50%, #0A4A52 100%)`,
      display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div style={{ width:"100%", maxWidth:520 }}>
        <div style={{ textAlign:"center", marginBottom:36 }}>
          <div style={{ width:64, height:64, borderRadius:16, background:T.teal,
            display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
            <Zap size={32} color="#fff" />
          </div>
          <div style={{ fontSize:28, fontWeight:800, color:"#fff", letterSpacing:.5 }}>DOJO 2.0</div>
          <div style={{ fontSize:14, color:T.mdTeal||"#B2DDE4", marginTop:4 }}>
            Workforce Training & Governance Platform
          </div>
          <div style={{ marginTop:8, display:"inline-block", background:"rgba(255,255,255,0.1)",
            borderRadius:99, padding:"4px 14px", fontSize:11, color:"rgba(255,255,255,0.6)" }}>
            🎯 Interactive Prototype — NLL Academy
          </div>
        </div>
        <div style={{ background:"rgba(255,255,255,0.06)", borderRadius:16,
          padding:24, backdropFilter:"blur(10px)", border:"1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.7)", marginBottom:16, fontWeight:500 }}>
            Select your role to enter the demo:
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {roles.map(r => (
              <button key={r.id} onClick={()=>onLogin(r.id)}
                onMouseEnter={()=>setHov(r.id)} onMouseLeave={()=>setHov(null)}
                style={{ background: hov===r.id ? "rgba(0,122,138,0.4)" : "rgba(255,255,255,0.07)",
                  border:`1px solid ${hov===r.id ? T.teal : "rgba(255,255,255,0.12)"}`,
                  borderRadius:12, padding:"14px 16px", cursor:"pointer", textAlign:"left",
                  transition:"all .2s" }}>
                <div style={{ fontSize:22, marginBottom:6 }}>{r.emoji}</div>
                <div style={{ color:"#fff", fontWeight:700, fontSize:14 }}>{r.label}</div>
                <div style={{ color:"rgba(255,255,255,0.5)", fontSize:11, marginTop:3 }}>{r.desc}</div>
              </button>
            ))}
          </div>
        </div>
        <div style={{ textAlign:"center", marginTop:16, fontSize:11, color:"rgba(255,255,255,0.3)" }}>
          Demo prototype · All data is simulated · NLL Academy Pvt. Ltd.
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   SCREEN 2 — MANAGEMENT DASHBOARD
══════════════════════════════════════════════════════════════════ */
const ManagementDashboard = () => {
  const [plant, setPlant] = useState("Plant 1")
  return (
    <div style={{ padding:24 }}>
      {/* Header row */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:700, color:T.dark }}>Effectiveness Monitoring Dashboard</div>
          <div style={{ fontSize:13, color:T.grey }}>Live training & quality performance overview</div>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {["Plant 1","Plant 2","All Plants"].map(p=>(
            <button key={p} onClick={()=>setPlant(p)}
              style={{ padding:"7px 14px", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer",
                background: plant===p ? T.navy : T.white, color: plant===p ? "#fff" : T.grey,
                border:`1px solid ${plant===p ? T.navy : T.mdGrey}` }}>{p}</button>
          ))}
        </div>
      </div>

      {/* KPI row */}
      <div style={{ display:"flex", gap:12, marginBottom:20 }}>
        <KPICard label="New Operators Joined" value="271" sub="This cycle" color={T.navy} icon={Users} />
        <KPICard label="New Opr. Trained" value="244" sub="89.9% trained" color={T.teal} icon={Award} />
        <KPICard label="Total Training Plan" value="271" sub="100% planned" color={T.purple} icon={Target} />
        <KPICard label="Total Training Actual" value="244" sub="↑ vs last cycle" color={T.green} icon={TrendingUp} />
        <KPICard label="Man-Related Defects" value="27" sub="↓ 18% vs last" color={T.orange} icon={AlertTriangle} />
      </div>

      {/* Charts grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
        <Card>
          <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:12 }}>Operators Training — Joined vs Trained</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={mpTrend.slice(0,7)}>
              <defs>
                <linearGradient id="gJ" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={T.teal} stopOpacity={0.2}/>
                  <stop offset="95%" stopColor={T.teal} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={T.mdGrey} />
              <XAxis dataKey="month" tick={{ fontSize:11 }} />
              <YAxis tick={{ fontSize:11 }} domain={[60,100]} />
              <Tooltip />
              <Area type="monotone" dataKey="Required" name="Joined" stroke={T.teal} fill="url(#gJ)" strokeWidth={2} />
              <Line type="monotone" dataKey="Available" name="Trained" stroke={T.orange} strokeWidth={2} dot={{ r:3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:12 }}>No. of Trainings — Plan vs Actual</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={trainPlan}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.mdGrey} />
              <XAxis dataKey="month" tick={{ fontSize:11 }} />
              <YAxis tick={{ fontSize:11 }} />
              <Tooltip />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize:11 }} />
              <Bar dataKey="Plan" fill={T.mdTeal||"#B2DDE4"} radius={[3,3,0,0]} />
              <Bar dataKey="Actual" fill={T.navy} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:12 }}>Man-Related Defects Trend</div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={defectTrend.slice(0,7)}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.mdGrey} />
              <XAxis dataKey="month" tick={{ fontSize:11 }} />
              <YAxis tick={{ fontSize:11 }} />
              <Tooltip />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize:11 }} />
              <Line type="monotone" dataKey="All Stations" stroke={T.orange} strokeWidth={2} dot={{ r:3 }} />
              <Line type="monotone" dataKey="CTQ Stations" stroke={T.teal} strokeWidth={2} dot={{ r:3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:10 }}>Action Planned Rejection</div>
          {["Red Bin Analysis","Re-Training of Operators","Top 5 Defects Analysis","SOP Adherence Review","CTQ Station Audit"].map((a,i)=>(
            <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
              padding:"9px 0", borderBottom: i<4 ? `1px solid ${T.mdGrey}` : "none" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ width:8, height:8, borderRadius:"50%",
                  background: i<2 ? T.red : i<4 ? T.amber : T.green }} />
                <span style={{ fontSize:13, color:T.dark }}>{a}</span>
              </div>
              <Badge label={i<2?"Open":i<4?"In Progress":"Done"}
                color={i<2?T.red:i<4?T.amber:T.green}
                bg={i<2?T.ltRed:i<4?T.ltAmber:T.ltGreen} />
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   SCREEN 3 — MANPOWER PLANNING
══════════════════════════════════════════════════════════════════ */
const ManpowerPlanning = () => {
  const [sel, setSel] = useState(null)
  const levels = [
    { level:"L1", req:8, avail:8, color:T.green },
    { level:"L2", req:25, avail:24, color:T.amber },
    { level:"L3", req:25, avail:25, color:T.green },
    { level:"L4", req:25, avail:25, color:T.green },
  ]
  const levelEmps = { L1:["Amit Sharma","Suresh Iyer","Sneha Reddy"], L2:["Priya Verma","Rahul Choudh.","Vikram Patel"], L3:["Ravi Kumar","Ananya Nair"], L4:["Manoj Mehta"] }
  return (
    <div style={{ padding:24 }}>
      <SectionTitle title="Advanced Manpower Planning" sub="Real-time operator availability vs requirement — All Stations, All Plants" />

      {/* Top KPIs */}
      <div style={{ display:"flex", gap:12, marginBottom:20 }}>
        {[["Total CTQ Stations","5",T.navy],["Operators Required","83",T.teal],["Operators Available","84",T.green],["Buffer Req.","10",T.amber],["Buffer Avail.","7",T.orange]].map(([l,v,c])=>(
          <KPICard key={l} label={l} value={v} color={c} />
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
        <Card>
          <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:12 }}>Manpower Availability Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mpTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.mdGrey} />
              <XAxis dataKey="month" tick={{ fontSize:10 }} />
              <YAxis tick={{ fontSize:10 }} domain={[55,105]} />
              <Tooltip />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize:11 }} />
              <Bar dataKey="Required" fill={T.ltTeal||"#B2DDE4"} radius={[3,3,0,0]} />
              <Bar dataKey="Available" fill={T.navy} radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:12 }}>Attrition Rate Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={attrition}>
              <defs>
                <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={T.red} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={T.red} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={T.mdGrey} />
              <XAxis dataKey="month" tick={{ fontSize:10 }} />
              <YAxis tick={{ fontSize:10 }} />
              <Tooltip />
              <Area type="monotone" dataKey="attrition" name="Attrition" stroke={T.red} fill="url(#gA)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Level cards + drill-down */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>
        <Card style={{ gridColumn:"1 / 2" }}>
          <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:12 }}>Operators Required vs Available</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
            {levels.map(l=>(
              <button key={l.level} onClick={()=>setSel(sel===l.level?null:l.level)}
                style={{ background: l.color, borderRadius:10, padding:"14px 16px",
                  cursor:"pointer", border: sel===l.level ? "3px solid #fff" : "3px solid transparent",
                  boxShadow: sel===l.level ? `0 0 0 3px ${l.color}` : "none",
                  transition:"all .2s", textAlign:"center" }}>
                <div style={{ fontSize:28, fontWeight:800, color:"#fff" }}>{l.avail}</div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.8)" }}>{l.level} Available</div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.6)", marginTop:2 }}>Req: {l.req}</div>
              </button>
            ))}
          </div>
          {sel && <div style={{ marginTop:14, padding:12, background:T.ltGrey, borderRadius:8 }}>
            <div style={{ fontSize:12, fontWeight:700, color:T.dark, marginBottom:8 }}>Employees in {sel}</div>
            {(levelEmps[sel]||[]).map(n=>(
              <div key={n} style={{ display:"flex", justifyContent:"space-between", padding:"6px 0",
                borderBottom:`1px solid ${T.mdGrey}`, fontSize:12, color:T.dark }}>
                <span>{n}</span>
                <Badge label="Certified" color={T.green} bg={T.ltGreen} />
              </div>
            ))}
          </div>}
        </Card>

        <Card style={{ gridColumn:"2 / 4" }}>
          <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:10 }}>Actions Planned for Manpower Shortage</div>
          {[["Buffer manpower planning","Active","High"],["Salary revision","In Progress","Med"],["Special perks","Planned","Low"],["OT incentive scheme","Planned","Low"]].map(([a,s,p],i)=>(
            <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
              padding:"10px 12px", borderRadius:8, marginBottom:6,
              background: s==="Active" ? T.ltGreen : s==="In Progress" ? T.ltAmber : T.ltGrey }}>
              <span style={{ fontSize:13, fontWeight:500, color:T.dark }}>{a}</span>
              <div style={{ display:"flex", gap:8 }}>
                <Badge label={p} color={p==="High"?T.red:p==="Med"?T.amber:T.grey} bg="white" />
                <Badge label={s} color={s==="Active"?T.green:s==="In Progress"?T.amber:T.grey}
                  bg={s==="Active"?T.ltGreen:s==="In Progress"?T.ltAmber:T.ltGrey} />
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   SCREEN 4 — SKILL MATRIX
══════════════════════════════════════════════════════════════════ */
const SkillMatrixScreen = () => {
  const [emp, setEmp] = useState(null)
  const [plant, setPlant] = useState("Plant 1")
  const filtered = plant==="All" ? EMPLOYEES : EMPLOYEES.filter(e=>e.plant===plant)
  return (
    <div style={{ padding:24 }}>
      {emp && <Modal title={`Skill Profile — ${emp.name}`} onClose={()=>setEmp(null)} width={480}>
        <div style={{ display:"flex", gap:16, marginBottom:16 }}>
          <div style={{ width:56, height:56, borderRadius:12, background:T.ltTeal,
            display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>👤</div>
          <div>
            <div style={{ fontWeight:700, fontSize:16, color:T.dark }}>{emp.name}</div>
            <div style={{ fontSize:13, color:T.grey }}>{emp.code} · {emp.dept} · {emp.plant}</div>
            <div style={{ display:"flex", gap:6, marginTop:6 }}>
              <Badge label={emp.level} color={T.navy} bg={T.ltTeal} />
              <StatusDot s={emp.status} />
            </div>
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:16 }}>
          {SKILLS.map((s,i)=>(
            <div key={s} style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
              padding:"6px 8px", borderRadius:6, background:T.ltGrey }}>
              <span style={{ fontSize:11, color:T.dark }}>{s}</span>
              <SkillDot level={emp.skills[i]} />
            </div>
          ))}
        </div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {[[0,"–",T.grey],[1,"Beginner",T.red],[2,"Intermediate",T.amber],[3,"Advanced",T.teal],[4,"Certified",T.green]].map(([l,label,c])=>(
            <span key={l} style={{ display:"flex", alignItems:"center", gap:5, fontSize:11 }}>
              <SkillDot level={l} /><span style={{ color:T.grey }}>{label}</span>
            </span>
          ))}
        </div>
      </Modal>}

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <div>
          <div style={{ fontSize:20, fontWeight:700, color:T.dark }}>Skill Matrix — Both Plants</div>
          <div style={{ fontSize:13, color:T.grey }}>Live competency grid · 4 = Certified, 3 = Advanced, 2 = Intermediate, 1 = Beginner</div>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {["Plant 1","Plant 2","All"].map(p=>(
            <button key={p} onClick={()=>setPlant(p)}
              style={{ padding:"7px 14px", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer",
                background: plant===p ? T.navy : T.white, color: plant===p ? "#fff" : T.grey,
                border:`1px solid ${plant===p ? T.navy : T.mdGrey}` }}>{p}</button>
          ))}
        </div>
      </div>

      <Card style={{ overflowX:"auto", padding:0 }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
          <thead>
            <tr style={{ background:T.navy }}>
              <th style={{ padding:"12px 16px", textAlign:"left", color:"#fff", fontWeight:600, position:"sticky", left:0, background:T.navy, minWidth:130 }}>Employee</th>
              {SKILLS.map(s=>(
                <th key={s} style={{ padding:"12px 8px", textAlign:"center", color:"#fff", fontWeight:600, minWidth:70, fontSize:11 }}>{s}</th>
              ))}
              <th style={{ padding:"12px 10px", textAlign:"center", color:T.mdTeal||"#B2DDE4", fontWeight:700 }}>Score</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((emp,ri)=>(
              <tr key={emp.id} style={{ background: ri%2===0 ? T.white : T.ltGrey,
                cursor:"pointer", transition:"background .15s" }}
                onMouseEnter={e=>e.currentTarget.style.background=T.ltTeal}
                onMouseLeave={e=>e.currentTarget.style.background=ri%2===0?T.white:T.ltGrey}
                onClick={()=>setEmp(emp)}>
                <td style={{ padding:"10px 16px", fontWeight:600, color:T.dark, position:"sticky", left:0,
                  background:"inherit", display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ width:28, height:28, borderRadius:"50%", background:T.ltTeal,
                    display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:T.teal, flexShrink:0 }}>
                    {emp.name[0]}
                  </div>
                  <div>
                    <div style={{ fontSize:12 }}>{emp.name.split(' ')[0]}</div>
                    <div style={{ fontSize:10, color:T.grey }}>{emp.level}</div>
                  </div>
                </td>
                {emp.skills.map((s,si)=>(
                  <td key={si} style={{ padding:"8px 4px", textAlign:"center" }}>
                    <SkillDot level={s} />
                  </td>
                ))}
                <td style={{ padding:"8px 10px", textAlign:"center", fontWeight:700, color:T.navy }}>
                  {emp.score}/48
                </td>
              </tr>
            ))}
            {/* Total row */}
            <tr style={{ background:T.navy }}>
              <td style={{ padding:"10px 16px", color:"#fff", fontWeight:700, fontSize:12 }}>Process Skill ↓</td>
              {SKILLS.map((_,si)=>(
                <td key={si} style={{ padding:"10px 4px", textAlign:"center", color:T.mdTeal||"#B2DDE4", fontWeight:700 }}>
                  {filtered.reduce((sum,e)=>sum+e.skills[si],0)}
                </td>
              ))}
              <td style={{ padding:"10px", textAlign:"center", color:T.orange, fontWeight:700 }}>
                {filtered.reduce((s,e)=>s+e.score,0)}
              </td>
            </tr>
          </tbody>
        </table>
      </Card>
      <div style={{ marginTop:10, fontSize:12, color:T.grey }}>
        💡 Click any row to see full skill profile. Min 2 certified stations enforced for deployment.
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   SCREEN 5 — EMPLOYEE HISTORY CARD
══════════════════════════════════════════════════════════════════ */
const EmployeeHistory = () => {
  const [selected, setSelected] = useState(EMPLOYEES[0])
  const attendance = [true,false,true,true,true,true]
  const history = [
    { topic:"Project Management Basics", date:"10-10-2023", dur:"2 Hr", faculty:"Nisha Yadav", type:"Workshop", comment:"Informative" },
    { topic:"First Aid Basics",          date:"18-07-2023", dur:"2 Hr", faculty:"Monica Sai",  type:"Classroom", comment:"Very useful" },
    { topic:"Safety DOJO — Level 1",     date:"02-03-2024", dur:"3 Hr", faculty:"Rahul T.",    type:"DOJO",      comment:"Passed (88%)" },
    { topic:"Welding Certification",     date:"15-05-2024", dur:"4 Hr", faculty:"Suresh P.",   type:"Practical", comment:"Certified" },
  ]
  const gaugeLevel = { L1:20, L2:40, L3:65, L4:90 }[selected.level] || 40
  return (
    <div style={{ padding:24 }}>
      <SectionTitle title="DOJO 2.0 — Employee Training History Card" />
      <div style={{ display:"flex", gap:16 }}>
        {/* Left: employee picker */}
        <div style={{ width:220, flexShrink:0 }}>
          <Card style={{ padding:12 }}>
            <div style={{ fontSize:12, fontWeight:600, color:T.grey, marginBottom:8 }}>Select Employee</div>
            {EMPLOYEES.slice(0,6).map(e=>(
              <button key={e.id} onClick={()=>setSelected(e)}
                style={{ width:"100%", display:"flex", alignItems:"center", gap:8, padding:"8px 10px",
                  borderRadius:8, marginBottom:4, cursor:"pointer", textAlign:"left",
                  background: selected.id===e.id ? T.ltTeal : "none",
                  border: selected.id===e.id ? `1px solid ${T.teal}` : "1px solid transparent" }}>
                <div style={{ width:30, height:30, borderRadius:"50%", background:T.ltTeal,
                  display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, color:T.teal, fontSize:13 }}>
                  {e.name[0]}
                </div>
                <div>
                  <div style={{ fontSize:12, fontWeight:600, color:T.dark }}>{e.name.split(' ')[0]}</div>
                  <div style={{ fontSize:10, color:T.grey }}>{e.level} · {e.dept}</div>
                </div>
              </button>
            ))}
          </Card>
        </div>

        {/* Main area */}
        <div style={{ flex:1 }}>
          <Card style={{ marginBottom:14 }}>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:8, marginBottom:10 }}>
              {[["Employee",selected.name],["E.Code",selected.code],["Department",selected.dept],
                ["Skill Level",selected.level],["Experience",selected.exp],["DOJ","07/04/2018"]].map(([l,v])=>(
                <div key={l}>
                  <div style={{ fontSize:10, color:T.grey }}>{l}</div>
                  <div style={{ fontSize:13, fontWeight:600, color:T.dark }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ background:T.ltGrey, borderRadius:8, padding:"10px 0" }}>
              <table style={{ width:"100%", fontSize:12, borderCollapse:"collapse" }}>
                <thead><tr style={{ background:T.navy }}>
                  {["Sr.","Training Topic","Date","Duration","Faculty","Type","Comments"].map(h=>(
                    <th key={h} style={{ padding:"8px 10px", color:"#fff", textAlign:"left", fontWeight:600 }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {history.map((h,i)=>(
                    <tr key={i} style={{ background: i%2===0 ? T.white : T.ltGrey }}>
                      <td style={{ padding:"8px 10px", color:T.grey }}>{i+1}</td>
                      <td style={{ padding:"8px 10px", fontWeight:500, color:T.dark }}>{h.topic}</td>
                      <td style={{ padding:"8px 10px", color:T.grey }}>{h.date}</td>
                      <td style={{ padding:"8px 10px", color:T.grey }}>{h.dur}</td>
                      <td style={{ padding:"8px 10px", color:T.grey }}>{h.faculty}</td>
                      <td style={{ padding:"8px 10px" }}><Badge label={h.type} color={T.teal} bg={T.ltTeal} /></td>
                      <td style={{ padding:"8px 10px", color:T.grey }}>{h.comment}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
            <Card>
              <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:10 }}>Skill Level Gauge</div>
              <div style={{ display:"flex", alignItems:"center", gap:16 }}>
                <div style={{ position:"relative", width:100, height:60 }}>
                  <svg viewBox="0 0 100 55" width="100" height="55">
                    <path d="M10 50 A40 40 0 0 1 90 50" fill="none" stroke={T.mdGrey} strokeWidth="12" strokeLinecap="round" />
                    <path d="M10 50 A40 40 0 0 1 90 50" fill="none" stroke={T.teal}
                      strokeWidth="12" strokeLinecap="round"
                      strokeDasharray={`${gaugeLevel * 1.26} 126`} />
                    <text x="50" y="52" textAnchor="middle" fontSize="11" fill={T.dark} fontWeight="700">{selected.level}</text>
                  </svg>
                </div>
                <div>
                  {["Beginner","Intermediate","Advanced","Expert"].map((l,i)=>(
                    <div key={l} style={{ display:"flex", alignItems:"center", gap:6, marginBottom:4 }}>
                      <div style={{ width:8, height:8, borderRadius:"50%",
                        background: i < Object.keys({L1:0,L2:1,L3:2,L4:3})[Object.values({L1:0,L2:1,L3:2,L4:3}).indexOf(parseInt(selected.level[1])-1)]+1 ? T.teal : T.mdGrey }} />
                      <span style={{ fontSize:11, color:T.grey }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
            <Card>
              <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:10 }}>Attendance — Current Training Cycle</div>
              <div style={{ display:"flex", gap:8, marginBottom:8 }}>
                {attendance.map((p,i)=>(
                  <div key={i} style={{ textAlign:"center" }}>
                    <div style={{ fontSize:10, color:T.grey, marginBottom:4 }}>Day {i+1}</div>
                    <div style={{ width:32, height:32, borderRadius:6, display:"flex", alignItems:"center",
                      justifyContent:"center", background: p ? T.ltGreen : T.ltRed }}>
                      {p ? <CheckCircle size={16} color={T.green} /> : <X size={16} color={T.red} />}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display:"flex", gap:16, fontSize:12 }}>
                <span style={{ color:T.green }}>✓ Present: {attendance.filter(Boolean).length}</span>
                <span style={{ color:T.red }}>✗ Absent: {attendance.filter(x=>!x).length}</span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   SCREEN 6 — TRAINING PORTAL
══════════════════════════════════════════════════════════════════ */
const TrainingPortal = () => {
  const [activeTest, setActiveTest] = useState(null)
  const [testQ, setTestQ] = useState(0)
  const [testScore, setTestScore] = useState(0)
  const [testDone, setTestDone] = useState(false)
  const questions = [
    { q:"What is the correct PPE for welding operations?", opts:["Gloves only","Full face shield + gloves + apron","Safety glasses only","No PPE needed"], ans:1 },
    { q:"Minimum certified stations required per operator?", opts:["1","2","3","4"], ans:1 },
    { q:"What triggers a mandatory refresh training?", opts:["10-day absence","20-day absence","45-day absence","60-day absence"], ans:2 },
  ]
  const handleAns = (i) => {
    if(i===questions[testQ].ans) setTestScore(s=>s+1)
    if(testQ < questions.length-1) setTestQ(q=>q+1)
    else setTestDone(true)
  }
  const progress = [24, 39, 61, 30]
  const levels = ["Basic Mastery","Intermediate Mastery","Advanced Mastery","Expert Mastery"]
  return (
    <div style={{ padding:24 }}>
      {activeTest && !testDone && <Modal title={`DOJO Test — ${activeTest}`} onClose={()=>{setActiveTest(null);setTestQ(0);setTestScore(0)}} width={500}>
        <div style={{ marginBottom:16 }}>
          <div style={{ fontSize:12, color:T.grey, marginBottom:4 }}>Question {testQ+1} of {questions.length}</div>
          <div style={{ background:T.mdGrey, borderRadius:99, height:4, overflow:"hidden" }}>
            <div style={{ width:`${((testQ)/questions.length)*100}%`, background:T.teal, height:"100%", transition:"width .3s" }} />
          </div>
        </div>
        <div style={{ fontSize:15, fontWeight:600, color:T.dark, marginBottom:16 }}>{questions[testQ].q}</div>
        {questions[testQ].opts.map((opt,i)=>(
          <button key={i} onClick={()=>handleAns(i)}
            style={{ width:"100%", textAlign:"left", padding:"12px 14px", marginBottom:8,
              borderRadius:8, border:`1px solid ${T.mdGrey}`, cursor:"pointer",
              background:T.white, fontSize:13, color:T.dark, transition:"all .15s" }}
            onMouseEnter={e=>{ e.target.style.background=T.ltTeal; e.target.style.borderColor=T.teal }}
            onMouseLeave={e=>{ e.target.style.background=T.white; e.target.style.borderColor=T.mdGrey }}>
            {String.fromCharCode(65+i)}. {opt}
          </button>
        ))}
      </Modal>}
      {testDone && <Modal title="Test Complete!" onClose={()=>{setActiveTest(null);setTestQ(0);setTestScore(0);setTestDone(false)}} width={360}>
        <div style={{ textAlign:"center", padding:20 }}>
          <div style={{ fontSize:48 }}>{testScore>=2?"🎉":"😔"}</div>
          <div style={{ fontSize:24, fontWeight:800, color: testScore>=2?T.green:T.red, marginTop:8 }}>
            {testScore>=2?"PASSED":"FAILED"}
          </div>
          <div style={{ fontSize:15, color:T.grey, marginTop:4 }}>Score: {testScore}/{questions.length}</div>
          <div style={{ marginTop:16, padding:"10px 16px", borderRadius:8,
            background: testScore>=2?T.ltGreen:T.ltRed, color: testScore>=2?T.green:T.red, fontWeight:600, fontSize:13 }}>
            {testScore>=2 ? "Level advancement criteria met!" : "Please review materials and retry in 24h"}
          </div>
        </div>
      </Modal>}

      <SectionTitle title="DOJO 2.0 Training Portal" sub="Employee self-learning view — Amit Sharma · Level 2 In Progress" />

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>
        {/* Progress */}
        <Card>
          <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:12 }}>Employee Progress</div>
          {levels.map((l,i)=>(
            <div key={l} style={{ marginBottom:10 }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}>
                <span style={{ color:T.dark }}>{l}</span>
                <span style={{ fontWeight:700, color:T.teal }}>{progress[i]}%</span>
              </div>
              <div style={{ background:T.mdGrey, borderRadius:99, height:6 }}>
                <div style={{ width:`${progress[i]}%`, background: i===2?T.teal:i===0?T.navy:T.grey,
                  height:"100%", borderRadius:99, transition:"width 1s ease" }} />
              </div>
            </div>
          ))}
        </Card>

        {/* DOJO Modules */}
        <Card>
          <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:12 }}>DOJO Training Modules</div>
          {TRAINING_MODULES.map((m,i)=>(
            <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
              padding:"7px 0", borderBottom: i<5?`1px solid ${T.mdGrey}`:"none" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <div style={{ fontSize:16 }}>{m.status==="Completed"?"✅":m.status==="In Progress"?"🔄":"🔒"}</div>
                <div>
                  <div style={{ fontSize:11, fontWeight:600, color: m.status==="Locked"?T.grey:T.dark }}>{m.name}</div>
                  <div style={{ fontSize:10, color:T.grey }}>{m.duration} · {m.type}</div>
                </div>
              </div>
              {m.score && <Badge label={`${m.score}%`} color={m.score>=75?T.green:T.amber} bg={m.score>=75?T.ltGreen:T.ltAmber} />}
            </div>
          ))}
        </Card>

        {/* Level tracker + tests */}
        <div>
          <Card style={{ marginBottom:12 }}>
            <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:10 }}>Employee Levels</div>
            {[["Level 1","Completed",T.green,T.ltGreen],["Level 2","In Progress",T.teal,T.ltTeal],["Level 3","Locked",T.grey,T.ltGrey]].map(([l,s,c,bg])=>(
              <div key={l} style={{ padding:"10px 12px", borderRadius:8, background:bg,
                marginBottom:6, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontWeight:600, fontSize:13, color:c }}>{l}</span>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <StatusDot s={s} />
                  {s==="In Progress" && <button style={{ background:T.teal, color:"#fff", border:"none",
                    borderRadius:6, padding:"4px 10px", fontSize:11, fontWeight:600, cursor:"pointer" }}>
                    Mark Complete
                  </button>}
                </div>
              </div>
            ))}
          </Card>
          <Card>
            <div style={{ fontSize:13, fontWeight:600, color:T.dark, marginBottom:10 }}>Start DOJO Tests</div>
            {["Dojo Test 1 (Safety)","Dojo Test 2 (Process)","Dojo Test 3 (Product)"].map((t,i)=>(
              <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
                padding:"8px 0", borderBottom:i<2?`1px solid ${T.mdGrey}`:"none" }}>
                <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                  <FileText size={14} color={T.teal} />
                  <span style={{ fontSize:12, color:T.dark }}>{t}</span>
                </div>
                <button onClick={()=>{setActiveTest(t);setTestQ(0);setTestScore(0);setTestDone(false)}}
                  style={{ background:T.orange, color:"#fff", border:"none", borderRadius:6,
                    padding:"5px 12px", fontSize:11, fontWeight:700, cursor:"pointer" }}>
                  Start Test
                </button>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   SCREEN 7 — MACHINE ALLOCATION
══════════════════════════════════════════════════════════════════ */
const MachineAllocation = () => {
  const [sel, setSel] = useState(null)
  const [added, setAdded] = useState({ 1:[], 2:[], 3:[], 4:[] })
  const available = EMPLOYEES.filter(e=>e.status==="Active").map(e=>e.name)
  return (
    <div style={{ padding:24 }}>
      <SectionTitle title="Machine Allocation Dashboard" sub="Assign qualified operators to machines by certification level" />
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        {MACHINES.map(m=>(
          <Card key={m.id}>
            <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:14 }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:70, height:70, borderRadius:12, background:T.ltGrey,
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:32 }}>
                  {m.img}
                </div>
                <div>
                  <div style={{ fontWeight:700, fontSize:14, color:T.dark }}>{m.name}</div>
                  <div style={{ display:"flex", gap:6, marginTop:4 }}>
                    <Badge label={m.status} color={m.status==="Running"?T.green:m.status==="Idle"?T.amber:T.red}
                      bg={m.status==="Running"?T.ltGreen:m.status==="Idle"?T.ltAmber:T.ltRed} />
                    {m.critcial && <Badge label="Critical" color={T.red} bg={T.ltRed} />}
                  </div>
                </div>
              </div>
            </div>
            {[1,2,3,4].map(lv=>(
              <div key={lv} style={{ marginBottom:10 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
                  <span style={{ fontSize:12, fontWeight:600, color:T.dark }}>Assign Employees — Level {lv}</span>
                  <button onClick={()=>setSel(`${m.id}-${lv}`)}
                    style={{ display:"flex", alignItems:"center", gap:4, background:T.green, color:"#fff",
                      border:"none", borderRadius:6, padding:"4px 10px", fontSize:11, cursor:"pointer" }}>
                    <Plus size={11} /> Add Employee
                  </button>
                </div>
                <table style={{ width:"100%", fontSize:11, borderCollapse:"collapse" }}>
                  <thead><tr style={{ background:T.navy }}>
                    <th style={{ padding:"5px 8px", color:"#fff", textAlign:"left" }}>SI NO</th>
                    <th style={{ padding:"5px 8px", color:"#fff", textAlign:"left" }}>Employee Name</th>
                    <th style={{ padding:"5px 8px", color:"#fff", textAlign:"left" }}>Status</th>
                  </tr></thead>
                  <tbody>
                    {(added[m.id]?.filter(a=>a.lv===lv)||[]).map((a,i)=>(
                      <tr key={i} style={{ background: i%2===0?T.white:T.ltGrey }}>
                        <td style={{ padding:"4px 8px" }}>{i+1}</td>
                        <td style={{ padding:"4px 8px" }}>{a.name}</td>
                        <td style={{ padding:"4px 8px" }}><Badge label="Assigned" color={T.teal} bg={T.ltTeal} /></td>
                      </tr>
                    ))}
                    {!(added[m.id]?.filter(a=>a.lv===lv)||[]).length && (
                      <tr><td colSpan={3} style={{ padding:"6px 8px", color:T.grey, fontStyle:"italic", textAlign:"center" }}>No operators assigned</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            ))}
          </Card>
        ))}
      </div>
      {sel && <Modal title={`Add Operator — Machine ${sel.split('-')[0]} · Level ${sel.split('-')[1]}`} onClose={()=>setSel(null)} width={380}>
        <div style={{ fontSize:12, color:T.grey, marginBottom:10 }}>Select a qualified operator to assign:</div>
        {available.slice(0,5).map((name,i)=>(
          <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
            padding:"10px 12px", borderRadius:8, marginBottom:6, background:T.ltGrey }}>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <div style={{ width:28, height:28, borderRadius:"50%", background:T.teal,
                color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:12 }}>
                {name[0]}
              </div>
              <span style={{ fontSize:13, fontWeight:500 }}>{name}</span>
            </div>
            <button onClick={()=>{
              const [mid,lv] = sel.split('-').map(Number)
              setAdded(p=>({ ...p, [mid]:[...(p[mid]||[]),{name,lv}] }))
              setSel(null)
            }} style={{ background:T.teal, color:"#fff", border:"none", borderRadius:6,
              padding:"5px 12px", fontSize:11, fontWeight:600, cursor:"pointer" }}>
              Assign
            </button>
          </div>
        ))}
      </Modal>}
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   SCREEN 8 — ALERTS & GOVERNANCE
══════════════════════════════════════════════════════════════════ */
const AlertsDashboard = () => {
  const [alerts, setAlerts] = useState(ALERTS)
  const [filter, setFilter] = useState("All")
  const ack = (id) => setAlerts(a=>a.map(x=>x.id===id?{...x,status:"Ack'd"}:x))
  const shown = filter==="All" ? alerts : alerts.filter(a=>a.severity===filter.toLowerCase())
  const counts = { critical: alerts.filter(a=>a.severity==="critical"&&a.status==="Open").length,
    warning: alerts.filter(a=>a.severity==="warning"&&a.status==="Open").length,
    info: alerts.filter(a=>a.severity==="info"&&a.status==="Open").length }
  return (
    <div style={{ padding:24 }}>
      <SectionTitle title="Alerts & Governance Dashboard" sub="System-generated alerts across all modules — real-time" />
      {/* Summary tiles */}
      <div style={{ display:"flex", gap:12, marginBottom:20 }}>
        {[["🔴 Critical",counts.critical,T.red,T.ltRed],["🟠 Warning",counts.warning,T.amber,T.ltAmber],["🔵 Info",counts.info,T.teal,T.ltTeal]].map(([l,v,c,bg])=>(
          <div key={l} style={{ flex:1, background:bg, borderRadius:12, padding:"16px 20px",
            border:`1px solid ${c}20` }}>
            <div style={{ fontSize:13, color:c, fontWeight:600 }}>{l}</div>
            <div style={{ fontSize:32, fontWeight:800, color:c }}>{v}</div>
            <div style={{ fontSize:11, color:c, opacity:.7 }}>Open alerts</div>
          </div>
        ))}
        <div style={{ flex:2, background:T.ltGrey, borderRadius:12, padding:"16px 20px", border:`1px solid ${T.mdGrey}` }}>
          <div style={{ fontSize:12, color:T.grey, marginBottom:8, fontWeight:600 }}>Alert Categories Active</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
            {["Certification Expiry","Skill Gap","Refresh Training","Evaluation Pending","Manpower Shortage","Multi-Skill Gap"].map(c=>(
              <Badge key={c} label={c} color={T.teal} bg={T.ltTeal} />
            ))}
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ display:"flex", gap:8, marginBottom:14 }}>
        {["All","Critical","Warning","Info"].map(f=>(
          <button key={f} onClick={()=>setFilter(f)}
            style={{ padding:"7px 16px", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer",
              background: filter===f ? T.navy : T.white, color: filter===f ? "#fff" : T.grey,
              border:`1px solid ${filter===f ? T.navy : T.mdGrey}` }}>{f}</button>
        ))}
      </div>

      {/* Alert cards */}
      {shown.map(a=>(
        <div key={a.id} style={{ display:"flex", alignItems:"flex-start", gap:14,
          padding:"14px 16px", borderRadius:10, marginBottom:8,
          background: a.status==="Ack'd" ? T.ltGrey : a.severity==="critical" ? T.ltRed : a.severity==="warning" ? T.ltAmber : T.ltTeal,
          border:`1px solid ${a.status==="Ack'd" ? T.mdGrey : a.severity==="critical" ? T.red+"40" : a.severity==="warning" ? T.amber+"40" : T.teal+"40"}`,
          opacity: a.status==="Ack'd" ? .65 : 1, transition:"all .2s" }}>
          <div style={{ fontSize:20, marginTop:2 }}>
            {a.severity==="critical"?"🔴":a.severity==="warning"?"🟠":"🔵"}
          </div>
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
              <span style={{ fontWeight:700, fontSize:13, color:T.dark }}>{a.type}</span>
              <SeverityBadge s={a.severity} />
              {a.status==="Ack'd" && <Badge label="Acknowledged" color={T.grey} bg={T.mdGrey} />}
            </div>
            <div style={{ fontSize:13, color:T.dark, marginBottom:2 }}>
              <span style={{ fontWeight:600 }}>{a.emp}</span> — {a.detail}
            </div>
            <div style={{ fontSize:11, color:T.grey }}>{a.time}</div>
          </div>
          {a.status==="Open" && <div style={{ display:"flex", gap:8 }}>
            <button onClick={()=>ack(a.id)}
              style={{ background:T.green, color:"#fff", border:"none", borderRadius:6,
                padding:"6px 12px", fontSize:11, fontWeight:600, cursor:"pointer",
                display:"flex", alignItems:"center", gap:4 }}>
              <CheckCircle size={12} /> Acknowledge
            </button>
            <button style={{ background:T.white, color:T.teal, border:`1px solid ${T.teal}`,
              borderRadius:6, padding:"6px 12px", fontSize:11, fontWeight:600, cursor:"pointer" }}>
              View
            </button>
          </div>}
        </div>
      ))}
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   SCREEN 9 — EVALUATION FORM
══════════════════════════════════════════════════════════════════ */
const EvaluationForm = () => {
  const [scores, setScores] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const checkpoints = [
    { id:"ph", label:"Part Handling", sub:"Check method of handling parts", max:2 },
    { id:"qi", label:"Quality of Input Material", sub:"Check quality of input material", max:2 },
    { id:"sop", label:"SOP Adherence", sub:"Work understanding & adherence to SOP/WI", max:2 },
    { id:"qo", label:"Quality of Output Part", sub:"Check quality of output part", max:2 },
    { id:"ct", label:"Cycle Time", sub:"Check as per SOP / Work Instruction (sec)", max:2 },
  ]
  const days = [1,2,3]
  const totalScore = Object.values(scores).reduce((s,v)=>s+(v||0),0)
  const maxScore = checkpoints.length * days.length * 2
  const pct = maxScore ? Math.round(totalScore/maxScore*100) : 0
  const passed = pct >= 60
  if(submitted) return (
    <div style={{ padding:24, display:"flex", alignItems:"center", justifyContent:"center", minHeight:500 }}>
      <Card style={{ maxWidth:400, textAlign:"center", padding:40 }}>
        <div style={{ fontSize:56, marginBottom:12 }}>{passed?"🎉":"❌"}</div>
        <div style={{ fontSize:24, fontWeight:800, color: passed?T.green:T.red }}>{passed?"PASSED":"FAILED"}</div>
        <div style={{ fontSize:14, color:T.grey, margin:"8px 0 20px" }}>Score: {pct}% (Min: 60%)</div>
        <div style={{ background: passed?T.ltGreen:T.ltRed, borderRadius:8, padding:12,
          color: passed?T.green:T.red, fontWeight:600, fontSize:13 }}>
          {passed?"Operator cleared for deployment. Certificate issued.":"Additional training required. Re-assessment in 3 days."}
        </div>
        <button onClick={()=>{setSubmitted(false);setScores({})}}
          style={{ marginTop:16, background:T.teal, color:"#fff", border:"none",
            borderRadius:8, padding:"10px 24px", fontSize:13, fontWeight:600, cursor:"pointer" }}>
          New Evaluation
        </button>
      </Card>
    </div>
  )
  return (
    <div style={{ padding:24 }}>
      <SectionTitle title="DOJO 2.0 — Employee Evaluation Form" sub="New joinee digital assessment — supervisor led" />
      <Card style={{ marginBottom:16 }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
          {[["Operator Name","New Joinee"],["E.Code","EMP-NEW"],["Line Name","Line B"],["Station Name","Welding St.3"]].map(([l,v])=>(
            <div key={l}>
              <div style={{ fontSize:11, color:T.grey, marginBottom:4 }}>{l}</div>
              <div style={{ fontSize:13, fontWeight:600, color:T.dark, padding:"6px 10px",
                background:T.ltGrey, borderRadius:6, border:`1px solid ${T.mdGrey}` }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ display:"flex", gap:16, marginTop:12, padding:"10px 14px", background:T.ltAmber, borderRadius:8 }}>
          <div style={{ fontSize:12 }}><span style={{ fontWeight:700, color:T.green }}>Pass: </span><span style={{ color:T.dark }}>≥60% marks + 100% SOP in last 3 days</span></div>
          <div style={{ fontSize:12 }}><span style={{ fontWeight:700, color:T.red }}>Fail: </span><span style={{ color:T.dark }}>Below 60% or SOP adherence &lt;100%</span></div>
          <div style={{ fontSize:12 }}><span style={{ fontWeight:700 }}>Marking: </span><span style={{ color:T.grey }}>0=Not following  1=Partial  2=Proper</span></div>
        </div>
      </Card>

      <Card style={{ overflowX:"auto", padding:0 }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
          <thead>
            <tr style={{ background:T.navy }}>
              <th style={{ padding:"10px 12px", color:"#fff", textAlign:"left", minWidth:40 }}>S.No</th>
              <th style={{ padding:"10px 12px", color:"#fff", textAlign:"left", minWidth:140 }}>Checkpoint</th>
              <th style={{ padding:"10px 12px", color:"#fff", textAlign:"center", minWidth:50 }}>Max</th>
              {days.flatMap(d=>[1,2,3].map(c=>(
                <th key={`${d}-${c}`} style={{ padding:"10px 6px", color:T.mdTeal||"#B2DDE4", textAlign:"center", minWidth:36, fontSize:10 }}>
                  D{d}C{c}
                </th>
              )))}
              <th style={{ padding:"10px 8px", color:T.orange, textAlign:"center" }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {checkpoints.map((cp,ri)=>(
              <tr key={cp.id} style={{ background: ri%2===0?T.white:T.ltGrey }}>
                <td style={{ padding:"10px 12px", color:T.grey }}>{ri+1}</td>
                <td style={{ padding:"10px 12px" }}>
                  <div style={{ fontWeight:600, color:T.dark }}>{cp.label}</div>
                  <div style={{ fontSize:10, color:T.grey }}>{cp.sub}</div>
                </td>
                <td style={{ padding:"10px 6px", textAlign:"center", fontWeight:700, color:T.navy }}>{cp.max}</td>
                {days.flatMap(d=>[1,2,3].map(c=>{
                  const key=`${cp.id}-${d}-${c}`
                  return (
                    <td key={key} style={{ padding:"6px 4px", textAlign:"center" }}>
                      <select value={scores[key]||""} onChange={e=>setScores(p=>({...p,[key]:Number(e.target.value)}))}
                        style={{ width:36, padding:"3px 2px", borderRadius:4, border:`1px solid ${T.mdGrey}`,
                          fontSize:11, textAlign:"center", background:scores[key]===2?T.ltGreen:scores[key]===1?T.ltAmber:scores[key]===0?"#FEE2E2":T.white }}>
                        <option value="">-</option>
                        <option value={0}>0</option>
                        <option value={1}>1</option>
                        <option value={2}>2</option>
                      </select>
                    </td>
                  )
                }))}
                <td style={{ padding:"10px 8px", textAlign:"center", fontWeight:700, color:T.teal }}>
                  {days.flatMap(d=>[1,2,3].map(c=>scores[`${cp.id}-${d}-${c}`]||0)).reduce((s,v)=>s+v,0)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr style={{ background:T.navy }}>
              <td colSpan={3} style={{ padding:"10px 12px", color:"#fff", fontWeight:700 }}>TOTAL SCORE</td>
              {days.flatMap(d=>[1,2,3].map(c=><td key={`t${d}${c}`} style={{ padding:"10px 6px", background:T.navy }} />))}
              <td style={{ padding:"10px 8px", textAlign:"center", fontWeight:800, color:T.orange, fontSize:14 }}>{totalScore}/{maxScore}</td>
            </tr>
          </tfoot>
        </table>
      </Card>

      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:16 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ background: passed&&totalScore>0 ? T.ltGreen : T.ltAmber, borderRadius:8,
            padding:"8px 16px", fontSize:13, fontWeight:600, color: passed&&totalScore>0 ? T.green : T.amber }}>
            {totalScore>0 ? `${pct}% — ${passed?"PASS":"FAIL"}` : "Fill in scores above"}
          </div>
        </div>
        <button onClick={()=>setSubmitted(true)} disabled={!totalScore}
          style={{ background: totalScore ? T.teal : T.mdGrey, color:"#fff", border:"none",
            borderRadius:8, padding:"10px 28px", fontSize:13, fontWeight:700,
            cursor: totalScore ? "pointer" : "not-allowed" }}>
          Submit Evaluation
        </button>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   SCREEN 10 — QR ONBOARDING
══════════════════════════════════════════════════════════════════ */
const QROnboarding = () => {
  const [step, setStep] = useState(0)
  const steps = [
    { label:"Generate QR", icon:"📱", desc:"HR Admin creates interview slot — unique QR code generated" },
    { label:"Candidate Scan", icon:"📷", desc:"Candidate scans QR at gate/kiosk — self-check-in recorded" },
    { label:"Aadhaar Capture", icon:"🪪", desc:"Aadhaar number captured, encrypted (AES-256) & masked" },
    { label:"Assessment", icon:"📝", desc:"Digital written + practical assessment via kiosk" },
    { label:"Profile Created", icon:"✅", desc:"Employee digital profile auto-created with full history" },
  ]
  const [scanning, setScanning] = useState(false)
  const [aadhar, setAadhar] = useState("")
  const [name, setName] = useState("")
  return (
    <div style={{ padding:24 }}>
      <SectionTitle title="QR-Based Onboarding Flow" sub="Simulated walkthrough of the candidate entry process" />

      {/* Progress stepper */}
      <div style={{ display:"flex", alignItems:"center", marginBottom:28 }}>
        {steps.map((s,i)=>(
          <div key={i} style={{ display:"flex", alignItems:"center", flex:i<4?1:"none" }}>
            <div onClick={()=>setStep(i)} style={{ display:"flex", flexDirection:"column", alignItems:"center",
              cursor:"pointer", opacity: step<i?0.5:1, transition:"opacity .2s" }}>
              <div style={{ width:44, height:44, borderRadius:"50%",
                background: step===i ? T.teal : step>i ? T.green : T.mdGrey,
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:20,
                boxShadow: step===i ? `0 0 0 4px ${T.ltTeal}` : "none", transition:"all .3s" }}>
                {step>i ? "✓" : s.icon}
              </div>
              <div style={{ fontSize:11, color: step>=i ? T.dark : T.grey, fontWeight: step===i?600:400,
                marginTop:6, textAlign:"center", width:80 }}>{s.label}</div>
            </div>
            {i<4 && <div style={{ flex:1, height:2, background: step>i ? T.green : T.mdGrey, margin:"0 4px 20px" }} />}
          </div>
        ))}
      </div>

      {/* Step content */}
      <Card style={{ maxWidth:600, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:20 }}>
          <div style={{ fontSize:48 }}>{steps[step].icon}</div>
          <div style={{ fontSize:18, fontWeight:700, color:T.dark, marginTop:8 }}>Step {step+1}: {steps[step].label}</div>
          <div style={{ fontSize:13, color:T.grey, marginTop:4 }}>{steps[step].desc}</div>
        </div>

        {step===0 && <div style={{ textAlign:"center" }}>
          <div style={{ display:"inline-block", padding:20, background:T.ltGrey, borderRadius:12, marginBottom:16 }}>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:2, width:140, margin:"0 auto" }}>
              {Array.from({length:49}).map((_,i)=>(
                <div key={i} style={{ width:18, height:18, borderRadius:2,
                  background:(i<7||i>=42||(i%7===0||i%7===6)) && (Math.random()>0.4) ? T.navy : "#fff",
                  border:`1px solid ${T.mdGrey}` }} />
              ))}
            </div>
          </div>
          <div style={{ fontSize:12, color:T.grey, marginBottom:16 }}>QR Code — Interview Slot #2024-0391</div>
          <button onClick={()=>setStep(1)} style={{ background:T.teal, color:"#fff", border:"none",
            borderRadius:8, padding:"10px 24px", fontSize:13, fontWeight:600, cursor:"pointer" }}>
            Simulate Candidate Scan →
          </button>
        </div>}

        {step===1 && <div style={{ textAlign:"center" }}>
          {!scanning ? <>
            <div style={{ width:180, height:180, margin:"0 auto 16px", borderRadius:12,
              background:"linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
              display:"flex", alignItems:"center", justifyContent:"center",
              position:"relative", overflow:"hidden" }}>
              <div style={{ fontSize:50, zIndex:2, position:"relative" }}>📷</div>
              <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:T.teal,
                animation:"none", opacity:0.8 }} />
            </div>
            <button onClick={()=>{setScanning(true);setTimeout(()=>{setScanning(false);setStep(2)},2000)}}
              style={{ background:T.orange, color:"#fff", border:"none", borderRadius:8,
                padding:"10px 24px", fontSize:13, fontWeight:600, cursor:"pointer" }}>
              📷 Scan QR Code
            </button>
          </> : <div>
            <div style={{ fontSize:36, marginBottom:8 }}>🔍</div>
            <div style={{ fontSize:14, color:T.teal, fontWeight:600 }}>Scanning QR Code...</div>
            <div style={{ width:200, height:4, background:T.mdGrey, borderRadius:99, margin:"12px auto" }}>
              <div style={{ width:"70%", height:"100%", background:T.teal, borderRadius:99, animation:"none" }} />
            </div>
            <div style={{ fontSize:12, color:T.grey }}>Please wait</div>
          </div>}
        </div>}

        {step===2 && <div>
          <div style={{ marginBottom:12 }}>
            <label style={{ fontSize:12, fontWeight:600, color:T.dark, display:"block", marginBottom:4 }}>Candidate Name</label>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Enter full name"
              style={{ width:"100%", padding:"9px 12px", border:`1px solid ${T.mdGrey}`, borderRadius:8,
                fontSize:13, outline:"none", boxSizing:"border-box" }} />
          </div>
          <div style={{ marginBottom:12 }}>
            <label style={{ fontSize:12, fontWeight:600, color:T.dark, display:"block", marginBottom:4 }}>Aadhaar Number</label>
            <input value={aadhar} onChange={e=>setAadhar(e.target.value)} placeholder="Enter 12-digit Aadhaar"
              maxLength={12} style={{ width:"100%", padding:"9px 12px", border:`1px solid ${T.mdGrey}`, borderRadius:8,
                fontSize:13, outline:"none", fontFamily:"monospace", boxSizing:"border-box" }} />
            {aadhar.length>=4 && <div style={{ fontSize:11, color:T.green, marginTop:4 }}>
              🔒 Will be stored as: XXXX-XXXX-{aadhar.slice(-4)} (AES-256 encrypted)
            </div>}
          </div>
          <button onClick={()=>setStep(3)} disabled={!name||aadhar.length<12}
            style={{ background: name&&aadhar.length>=12 ? T.teal : T.mdGrey, color:"#fff", border:"none",
              borderRadius:8, padding:"10px 24px", fontSize:13, fontWeight:600, cursor: name&&aadhar.length>=12?"pointer":"not-allowed" }}>
            Save & Continue →
          </button>
        </div>}

        {step===3 && <div style={{ textAlign:"center" }}>
          <div style={{ background:T.ltTeal, borderRadius:10, padding:16, marginBottom:16, textAlign:"left" }}>
            <div style={{ fontWeight:700, fontSize:13, color:T.dark, marginBottom:8 }}>✅ Aadhaar Match Found — Returning Employee!</div>
            <div style={{ fontSize:12, color:T.grey }}>Previous record: {name||"Candidate"} · Last active: Jun 2023 · 3 certifications restored</div>
          </div>
          <div style={{ fontSize:14, color:T.dark, marginBottom:16 }}>Assessment: Safety DOJO Written Test</div>
          <button onClick={()=>setStep(4)} style={{ background:T.orange, color:"#fff", border:"none",
            borderRadius:8, padding:"10px 24px", fontSize:13, fontWeight:700, cursor:"pointer" }}>
            Launch Digital Assessment →
          </button>
        </div>}

        {step===4 && <div style={{ textAlign:"center" }}>
          <div style={{ background:T.ltGreen, borderRadius:12, padding:20, marginBottom:16 }}>
            <div style={{ fontSize:32, marginBottom:8 }}>🎉</div>
            <div style={{ fontSize:18, fontWeight:800, color:T.green }}>Profile Created!</div>
            <div style={{ fontSize:13, color:T.dark, marginTop:6 }}>{name||"New Employee"} · EMP-NEW-{Math.floor(Math.random()*900+100)}</div>
            <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:10 }}>
              <Badge label="Level 1 Assigned" color={T.teal} bg={T.ltTeal} />
              <Badge label="Induction Scheduled" color={T.green} bg={T.ltGreen} />
              <Badge label="Aadhaar Encrypted" color={T.navy} bg={T.ltTeal} />
            </div>
          </div>
          <button onClick={()=>{setStep(0);setName("");setAadhar("")}}
            style={{ background:T.teal, color:"#fff", border:"none", borderRadius:8,
              padding:"10px 24px", fontSize:13, fontWeight:600, cursor:"pointer" }}>
            ↺ Start New Candidate
          </button>
        </div>}

        <div style={{ display:"flex", justifyContent:"center", gap:6, marginTop:20 }}>
          {steps.map((_,i)=>(
            <div key={i} onClick={()=>setStep(i)} style={{ width: step===i?20:6, height:6, borderRadius:99,
              background: step===i?T.teal:T.mdGrey, cursor:"pointer", transition:"all .3s" }} />
          ))}
        </div>
      </Card>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════════
   MAIN APP
══════════════════════════════════════════════════════════════════ */
const SCREEN_TITLES = {
  dashboard:"Management Review Dashboard", manpower:"Advanced Manpower Planning",
  skills:"Skill Matrix — Both Plants", employee:"Employee Training History Card",
  training:"DOJO Training Portal", machines:"Machine Allocation Dashboard",
  alerts:"Alerts & Governance", evaluation:"Employee Evaluation Form",
  qr:"QR-Based Onboarding"
}

export default function DOJOApp() {
  const [screen, setScreen] = useState("login")
  const [role, setRole] = useState(null)
  const [nav, setNav] = useState("dashboard")
  const [collapsed, setCollapsed] = useState(false)

  if(screen==="login") return <LoginScreen onLogin={r=>{ setRole(r); setScreen("app") }} />

  const screens = { dashboard:<ManagementDashboard />, manpower:<ManpowerPlanning />,
    skills:<SkillMatrixScreen />, employee:<EmployeeHistory />, training:<TrainingPortal />,
    machines:<MachineAllocation />, alerts:<AlertsDashboard />, evaluation:<EvaluationForm />,
    qr:<QROnboarding /> }

  return (
    <div style={{ display:"flex", height:"100vh", fontFamily:"'Segoe UI', system-ui, -apple-system, sans-serif",
      background:T.ltGrey, overflow:"hidden" }}>
      <style>{`* { box-sizing: border-box; margin: 0; padding: 0; } ::-webkit-scrollbar { width: 5px; } ::-webkit-scrollbar-track { background: #f1f1f1; } ::-webkit-scrollbar-thumb { background: #B2DDE4; border-radius: 99px; }`}</style>
      <Sidebar active={nav} setActive={setNav} role={role} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        <TopBar title={SCREEN_TITLES[nav]} setScreen={setScreen} />
        <div style={{ flex:1, overflowY:"auto" }}>
          {screens[nav]}
        </div>
      </div>
    </div>
  )
}
