import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  Bookmark,
  BookOpen,
  BookOpenCheck,
  Bot,
  CalendarDays,
  Check,
  CheckCircle2,
  CheckSquare2,
  ChevronDown,
  ChevronRight,
  CircleCheckBig,
  CircleDashed,
  ClipboardCheck,
  Clock3,
  Compass,
  Database,
  Eye,
  FileText,
  HeartHandshake,
  Home,
  ImageIcon,
  Info,
  Layers3,
  LayoutDashboard,
  Lightbulb,
  ListTodo,
  LockKeyhole,
  Megaphone,
  Menu,
  Mic,
  MoreHorizontal,
  MessageSquareText,
  Network,
  Newspaper,
  Paperclip,
  Plus,
  Radar,
  RefreshCw,
  Route,
  Search,
  Send,
  Settings2,
  Share2,
  ShieldCheck,
  Sparkles,
  Table2,
  ThumbsDown,
  TrendingUp,
  UserCheck,
  UserRound,
  Users,
  Workflow,
  X,
} from "lucide-react";
import {
  classRows,
  feishuMappings,
  initialTasks,
  managerMetrics,
  opportunities,
  parentReport,
  roles,
  students,
  teacherAlerts,
} from "./data";
import ChromaGrid from "./components/ChromaGrid";
import ClickSpark from "./components/ClickSpark";
import PillNav from "./components/PillNav";

const navConfig = {
  student: [
    { id: "overview", label: "今天", icon: Home },
    { id: "opportunities", label: "探索", icon: Compass },
    { id: "actions", label: "行动", icon: CheckSquare2 },
    { id: "profile", label: "我的成长", icon: Radar },
    { id: "data", label: "飞书足迹", icon: Workflow },
  ],
  teacher: [
    { id: "overview", label: "教师工作台", icon: LayoutDashboard },
    { id: "queue", label: "学生支持队列", icon: Users },
    { id: "interview", label: "面谈助手", icon: MessageSquareText },
    { id: "resources", label: "资源审核", icon: BookOpenCheck },
    { id: "data", label: "数据流转", icon: Database },
  ],
  manager: [
    { id: "overview", label: "数据总览", icon: BarChart3 },
    { id: "classes", label: "班级分析", icon: Users },
    { id: "resources", label: "资源治理", icon: Layers3 },
    { id: "quality", label: "模型质量", icon: ShieldCheck },
    { id: "integration", label: "飞书接入", icon: Settings2 },
  ],
  parent: [
    { id: "overview", label: "成长动态", icon: Activity },
    { id: "support", label: "支持建议", icon: HeartHandshake },
    { id: "activities", label: "学校活动", icon: CalendarDays },
    { id: "privacy", label: "授权管理", icon: LockKeyhole },
  ],
};

const roleMeta = {
  student: { label: "学生", name: "林知夏", avatar: "林", color: "teal" },
  teacher: { label: "教师", name: "陈老师", avatar: "陈", color: "blue" },
  manager: { label: "管理者", name: "王主任", avatar: "王", color: "orange" },
  parent: { label: "家长", name: "林妈妈", avatar: "林", color: "coral" },
};

const dimensionLabels = ["兴趣倾向", "能力优势", "价值取向", "行动力", "探索状态", "决策准备度"];

const studentFeedItems = [
  {
    id: "health-project",
    category: "机会",
    filter: "活动",
    kind: "featured",
    image: "/assets/health-project.jpg",
    title: "把一次好奇，变成真正帮助别人的作品",
    description: "校园健康传播挑战正在招募。你会和同伴一起选择一个真实健康问题，完成调研、设计和公开表达。",
    reason: "推荐给你，因为你近期在同理心、表达和社会价值上的证据持续增强。",
    meta: "2 周 · 6 人小组 · 有导师反馈",
  },
  {
    id: "career-course",
    category: "互动课程",
    filter: "课程",
    kind: "course",
    image: "/assets/career-course.jpg",
    title: "25 分钟体验：医患沟通究竟难在哪里？",
    description: "不是听职业介绍，而是亲自完成一次信息解释、情绪回应和方案沟通。",
    reason: "完成后可以比较：你喜欢的是医学知识，还是直接帮助人的过程。",
    meta: "25 分钟 · 情境对话 · 生成复盘",
  },
  {
    id: "green-news",
    category: "职业热点",
    filter: "职业热点",
    kind: "news",
    image: "/assets/family-workshop.jpg",
    title: "当设计师开始解决公共健康与城市问题",
    description: "服务设计正在医疗、公共服务和社区治理中形成新的真实岗位。看看设计能力如何与社会价值连接。",
    reason: "这是医学与设计之间的交叉方向，适合你继续比较。",
    meta: "5 分钟阅读 · 今日更新",
  },
  {
    id: "reflection",
    category: "成长记录",
    filter: "成长记录",
    kind: "reflection",
    title: "你刚刚完成了公共健康海报",
    description: "比起最后的视觉效果，你在访谈和整理他人需求时投入得更久。这个发现值得留下来。",
    reason: "写下一句话，帮助未来的你记住这次真实感受。",
    meta: "来自今天 15:40 的作品证据",
  },
  {
    id: "campus-day",
    category: "学校活动",
    filter: "活动",
    kind: "activity",
    image: "/assets/campus-activity.jpg",
    title: "本周五：职业体验开放日",
    description: "医学、工程、设计和社会服务四个主题空间同时开放，可以自由选择两个区域体验。",
    reason: "小雷达建议你保留一个反向探索区域，避免推荐越来越窄。",
    meta: "7 月 24 日 · 校内 · 报名截止还有 2 天",
  },
];

function App() {
  const [role, setRole] = useState("student");
  const [activePage, setActivePage] = useState("overview");
  const [studentId, setStudentId] = useState("lin");
  const [tasks, setTasks] = useState(initialTasks);
  const [alerts, setAlerts] = useState(teacherAlerts);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "aily",
      text: "你最近对医学和设计都投入了不少时间。与其现在急着选一个，我们可以先做一次能比较两者的真实任务。",
      skill: "小镜子",
    },
    {
      id: 2,
      sender: "aily",
      text: "我建议先完成“医患沟通情境模拟”，预计 25 分钟。你愿意把它加入本周行动吗？",
      skill: "小教练",
      action: true,
    },
  ]);
  const [toast, setToast] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [parentAuthorized, setParentAuthorized] = useState(true);
  const [studentChatOpen, setStudentChatOpen] = useState(
    () => new URLSearchParams(window.location.search).get("view") === "aily",
  );
  const [syncOpen, setSyncOpen] = useState(false);
  const [syncEvents, setSyncEvents] = useState([
    {
      id: 1,
      title: "Aily 生成个性化成长信息流",
      source: "学生端",
      time: "刚刚",
      steps: ["读取画像快照", "匹配课程与机会", "Base 记录推荐", "飞书页面完成渲染"],
    },
  ]);

  const student = students[studentId];
  const activeNav = navConfig[role];

  function showToast(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  function recordSync(title, steps, source = roleMeta[role].label + "端") {
    setSyncEvents((current) => [
      {
        id: Date.now(),
        title,
        source,
        time: "刚刚",
        steps,
      },
      ...current,
    ].slice(0, 8));
  }

  function changeRole(nextRole) {
    setRole(nextRole);
    setActivePage("overview");
    closeStudentChat();
    setMobileNavOpen(false);
  }

  function changePage(pageId) {
    setActivePage(pageId);
    closeStudentChat();
    setMobileNavOpen(false);
  }

  function openStudentChat() {
    const url = new URL(window.location.href);
    url.searchParams.set("view", "aily");
    window.history.replaceState({}, "", url);
    setStudentChatOpen(true);
  }

  function closeStudentChat() {
    const url = new URL(window.location.href);
    url.searchParams.delete("view");
    window.history.replaceState({}, "", url);
    setStudentChatOpen(false);
  }

  function updateTask(taskId, action) {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId) return task;
        if (action === "complete") return { ...task, status: "done", progress: 100 };
        if (action === "difficulty") return { ...task, status: "blocked" };
        if (action === "reschedule") return { ...task, status: "doing", due: "7 月 26 日 20:00" };
        return task;
      }),
    );

    if (action === "complete") {
      showToast("已完成，并同步飞书 Task、Base 证据表和画像更新队列");
      recordSync("学生完成行动", ["Task 状态更新", "Base 写入行动结果", "生成 EvidenceCandidate", "刷新画像快照"]);
    }
    if (action === "difficulty") {
      showToast("困难已记录，飞书已生成教师支持待办");
      recordSync("学生反馈遇到困难", ["消息卡片接收反馈", "Base 写入困难原因", "Aily 提供基础支持", "生成教师待办与飞书提醒"]);
    }
    if (action === "reschedule") {
      showToast("任务已延期，并同步更新飞书 Task");
      recordSync("学生调整行动时间", ["Task 截止时间更新", "Base action 镜像更新", "重新计算提醒时间"]);
    }
  }

  function addOpportunity(opportunity) {
    const exists = tasks.some((task) => task.title.includes(opportunity.title));
    if (!exists) {
      setTasks((current) => [
        ...current,
        {
          id: Date.now(),
          title: `参加${opportunity.title}`,
          meta: `${opportunity.type} · 智能匹配`,
          due: "待安排时间",
          status: "todo",
          progress: 0,
        },
      ]);
    }
    showToast(exists ? "该机会已经在行动清单中" : "已生成行动草稿，并写入飞书 Task 与 Base");
    if (!exists) {
      recordSync("学生把机会加入探索", ["Aily 保存推荐理由", "Base 创建 action 草稿", "Task 创建待安排任务", "教师端可见阶段进度"]);
    }
  }

  function sendMessage(text) {
    const value = text.trim();
    if (!value) return;
    const userMessage = { id: Date.now(), sender: "user", text: value };
    let reply = "我先把你的想法记录为一条候选线索。接下来可以用一个低成本行动验证，而不是马上给它下结论。";
    let skill = "小镜子";

    if (value.includes("困难") || value.includes("做不到")) {
      reply = "谢谢你直接说出来。具体是时间不够、不知道怎么开始，还是任务让你感到压力？你可以选一个，我会先帮你拆小。";
      skill = "小教练";
    } else if (value.includes("推荐") || value.includes("机会")) {
      reply = "结合你近期的同理心、表达和社会价值证据，我筛出了两个低门槛机会，并保留一个反向探索方向，避免推荐越来越窄。";
      skill = "小雷达";
    } else if (value.includes("适合") || value.includes("方向")) {
      reply = "目前证据支持医学健康与服务设计两个方向，但置信度还不足以定论。你真正需要比较的是：你更享受直接帮助人的过程，还是把复杂问题设计得更易用。";
      skill = "小镜子";
    }

    setMessages((current) => [
      ...current,
      userMessage,
      { id: Date.now() + 1, sender: "aily", text: reply, skill },
    ]);
    recordSync("学生与 Aily 完成一次成长对话", ["Aily 意图识别", "保存 RawEvent", "抽取候选成长线索", "等待后续行动验证"]);
  }

  function resolveAlert(alertId) {
    setAlerts((current) => current.filter((alert) => alert.id !== alertId));
    showToast("处理结果已回填 Base，并同步学生支持记录与管理指标");
    recordSync("教师完成一次学生支持", ["教师待办关闭", "Base 写入 intervention", "学生端更新支持状态", "管理看板刷新处理时效"], "教师端");
  }

  function updateParentAuthorization(authorized) {
    setParentAuthorized(authorized);
    showToast(authorized ? "授权已生效，飞书已更新家长可见范围" : "授权已撤回，家长报告立即停止展示");
    recordSync(
      authorized ? "家长报告授权生效" : "家长报告授权撤回",
      ["更新 consent 授权记录", "重算角色可见字段", "刷新家长报告", "写入审计日志"],
      "家长端",
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        role={role}
        activePage={activePage}
        navItems={activeNav}
        open={mobileNavOpen}
        onPageChange={changePage}
        onClose={() => setMobileNavOpen(false)}
      />

      <div className="app-stage">
        <Topbar
          role={role}
          onRoleChange={changeRole}
          onMenu={() => setMobileNavOpen(true)}
          onSyncOpen={() => setSyncOpen(true)}
          syncCount={syncEvents.length}
        />

        <main className="main-content">
          <ClickSpark
            className="growth-click-spark"
            disabled={role === "teacher" || role === "manager"}
            sparkColor={role === "parent" ? "#cf6d57" : "#187d70"}
          >
            {role === "student" && (
              <StudentPages
                page={activePage}
                student={student}
                studentId={studentId}
                onStudentChange={setStudentId}
                tasks={tasks}
                messages={messages}
                onSend={sendMessage}
                onTaskAction={updateTask}
                onAddOpportunity={addOpportunity}
                onSync={recordSync}
                chatOpen={studentChatOpen}
                onOpenChat={openStudentChat}
                onCloseChat={closeStudentChat}
              />
            )}
            {role === "teacher" && (
              <TeacherPages page={activePage} alerts={alerts} onResolve={resolveAlert} />
            )}
            {role === "manager" && <ManagerPages page={activePage} />}
            {role === "parent" && (
              <ParentPages
                page={activePage}
                authorized={parentAuthorized}
                onAuthorizationChange={updateParentAuthorization}
                onSync={recordSync}
              />
            )}
          </ClickSpark>
        </main>
      </div>

      {toast && (
        <div className="toast" role="status">
          <CheckCircle2 size={18} />
          <span>{toast}</span>
        </div>
      )}

      <FeishuSyncTracker
        events={syncEvents}
        open={syncOpen}
        onOpen={() => setSyncOpen(true)}
        onClose={() => setSyncOpen(false)}
      />
    </div>
  );
}

function Sidebar({ role, activePage, navItems, open, onPageChange, onClose }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="关闭菜单" onClick={onClose} />}
      <aside className={`sidebar ${open ? "is-open" : ""}`}>
        <div className="brand-row">
          <div className="brand-mark" aria-hidden="true">
            <Route size={20} />
          </div>
          <div>
            <strong>探迹</strong>
            <span>成长空间</span>
          </div>
          <button className="icon-button sidebar-close" onClick={onClose} aria-label="关闭菜单">
            <X size={18} />
          </button>
        </div>

        <nav className="primary-nav" aria-label={`${roleMeta[role].label}导航`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={activePage === item.id ? "active" : ""}
                onClick={() => onPageChange(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-spacer" />

        <div className="feishu-summary">
          <div className="feishu-summary-icon">
            <Bot size={17} />
          </div>
          <div>
            <strong>飞书能力映射</strong>
            <span>Aily · Base · Task · 卡片</span>
          </div>
          <ChevronRight size={16} />
        </div>

        <div className="sidebar-footer">
          <div className="avatar avatar-small">{roleMeta[role].avatar}</div>
          <div>
            <strong>{roleMeta[role].name}</strong>
            <span>{roleMeta[role].label}工作区</span>
          </div>
          <ChevronDown size={15} />
        </div>
      </aside>
    </>
  );
}

function Topbar({ role, onRoleChange, onMenu, onSyncOpen, syncCount }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button mobile-menu" onClick={onMenu} aria-label="打开菜单">
          <Menu size={20} />
        </button>
        <div className="school-label">
          <span className="school-symbol">海</span>
          <div>
            <strong>探迹成长空间</strong>
            <span>宁海海亮学校 · 试点</span>
          </div>
        </div>
      </div>

      <PillNav
        items={roles}
        activeId={role}
        onSelect={onRoleChange}
        logo={<Route size={17} />}
        logoLabel="探迹成长空间角色视角"
      />

      <div className="topbar-actions">
        <button className="feishu-connected" onClick={onSyncOpen}>
          <Workflow size={15} />
          飞书已连接
          <span>{syncCount}</span>
        </button>
        <button className="icon-button" aria-label="搜索" title="搜索">
          <Search size={18} />
        </button>
        <button className="icon-button notification-button" aria-label="通知" title="通知">
          <Bell size={18} />
          <span className="notification-dot" />
        </button>
      </div>
    </header>
  );
}

function StudentPages({
  page,
  student,
  studentId,
  onStudentChange,
  tasks,
  messages,
  onSend,
  onTaskAction,
  onAddOpportunity,
  onSync,
  chatOpen,
  onOpenChat,
  onCloseChat,
}) {
  if (chatOpen) {
    return (
      <AilyChatPage
        student={student}
        messages={messages}
        tasks={tasks}
        onSend={onSend}
        onClose={onCloseChat}
        onAddOpportunity={onAddOpportunity}
        onSync={onSync}
      />
    );
  }
  if (page === "profile") return <ProfilePage student={student} onStudentChange={onStudentChange} studentId={studentId} />;
  if (page === "actions") return <ActionsPage tasks={tasks} onTaskAction={onTaskAction} />;
  if (page === "opportunities") return <OpportunitiesPage onAddOpportunity={onAddOpportunity} />;
  if (page === "data") return <DataFlowPage />;

  return (
    <StudentDashboard
      student={student}
      studentId={studentId}
      onStudentChange={onStudentChange}
      tasks={tasks}
      messages={messages}
      onSend={onSend}
      onTaskAction={onTaskAction}
      onAddOpportunity={onAddOpportunity}
      onSync={onSync}
      onOpenChat={onOpenChat}
    />
  );
}

function StudentDashboard({
  student,
  studentId,
  onStudentChange,
  tasks,
  onSend,
  onTaskAction,
  onAddOpportunity,
  onSync,
  onOpenChat,
}) {
  const [activeFilter, setActiveFilter] = useState("为你推荐");
  const [savedItems, setSavedItems] = useState([]);
  const [hiddenItems, setHiddenItems] = useState([]);
  const [askDraft, setAskDraft] = useState("");
  const [reflection, setReflection] = useState("");
  const filters = ["为你推荐", "课程", "活动", "职业热点", "成长记录"];
  const visibleItems = useMemo(
    () => studentFeedItems.filter((item) => !hiddenItems.includes(item.id) && (activeFilter === "为你推荐" || item.filter === activeFilter)),
    [activeFilter, hiddenItems],
  );

  function askAily(event) {
    event.preventDefault();
    if (askDraft.trim()) onSend(askDraft);
    setAskDraft("");
    onOpenChat();
  }

  function toggleSaved(item) {
    const saved = savedItems.includes(item.id);
    setSavedItems((current) => saved ? current.filter((id) => id !== item.id) : [...current, item.id]);
    onSync(saved ? "学生取消收藏信息流内容" : "学生收藏信息流内容", ["消息卡片接收操作", "Base 更新内容偏好", "Aily 调整后续推荐"]);
  }

  function hideItem(item) {
    setHiddenItems((current) => [...current, item.id]);
    onSync("学生标记不感兴趣", ["Base 记录负反馈", "降低相似内容权重", "保留反向探索最低配额"]);
  }

  function primaryAction(item) {
    if (item.id === "health-project") {
      onAddOpportunity(opportunities[0]);
      return;
    }
    if (item.id === "career-course") {
      onSend("我想开始医患沟通情境模拟");
      onSync("学生开始互动课程", ["Aily 加载情境课", "记录课程开始事件", "创建待反馈节点"]);
      return;
    }
    if (item.id === "campus-day") {
      onSync("学生报名职业体验开放日", ["消息卡片确认报名", "Base 更新活动名单", "Task 创建活动提醒", "教师端更新参与人数"]);
      return;
    }
    onSync("学生打开职业热点内容", ["记录有效阅读事件", "更新方向接触记录", "Aily 等待学生主动反馈"]);
  }

  function saveReflection() {
    if (!reflection.trim()) return;
    onSend(`我对公共健康海报的发现是：${reflection}`);
    onSync("学生写下成长反思", ["保存 RawEvent", "Aily 抽取候选线索", "Base 写入成长记录", "等待行动证据交叉验证"]);
    setReflection("");
  }

  return (
    <div className="student-feed-page">
      <section className="student-welcome">
        <div className="student-welcome-copy">
          <span>星期日 · 7 月 19 日</span>
          <h1>{student.name.slice(1)}，今天想探索什么？</h1>
          <p>不需要马上找到答案。先看看、试一次，再听听自己的真实感受。</p>
        </div>
        <StudentSelector value={studentId} onChange={onStudentChange} />
        <form className="aily-ask-bar" onSubmit={askAily}>
          <div className="aily-ask-icon"><Sparkles size={19} /></div>
          <input value={askDraft} onChange={(event) => setAskDraft(event.target.value)} onFocus={onOpenChat} placeholder="问 Aily：这个方向平时究竟在做什么？" />
          <button type="submit"><Send size={17} />问一问</button>
        </form>
      </section>

      <div className="student-feed-tabs">
        {filters.map((filter) => <button key={filter} className={activeFilter === filter ? "active" : ""} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
      </div>

      <div className="student-feed-layout">
        <section className="feed-column" aria-label="个性化成长信息流">
          {visibleItems.length > 0 && (
            <ChromaGrid className="student-feed-chroma" radius={330} ariaLabel="探索内容聚焦区">
              {visibleItems.map((item) => item.kind === "reflection" ? (
                <ReflectionFeedCard key={item.id} item={item} value={reflection} onChange={setReflection} onSave={saveReflection} />
              ) : (
                <StudentFeedCard
                  key={item.id}
                  item={item}
                  saved={savedItems.includes(item.id)}
                  onSave={() => toggleSaved(item)}
                  onHide={() => hideItem(item)}
                  onPrimary={() => primaryAction(item)}
                />
              ))}
            </ChromaGrid>
          )}
          {visibleItems.length === 0 && <div className="feed-empty"><Compass size={28} /><strong>这一栏暂时看完了</strong><span>去“为你推荐”看看新的探索线索。</span></div>}
        </section>

        <StudentFeedRail student={student} tasks={tasks} onTaskAction={onTaskAction} onOpenChat={onOpenChat} />
      </div>
    </div>
  );
}

function StudentFeedCard({ item, saved, onSave, onHide, onPrimary }) {
  const primaryLabels = {
    "health-project": "加入行动",
    "career-course": "开始体验",
    "green-news": "继续阅读",
    "campus-day": "报名活动",
  };
  const icons = {
    机会: Compass,
    互动课程: BookOpen,
    职业热点: Newspaper,
    学校活动: Megaphone,
  };
  const CategoryIcon = icons[item.category] || Compass;
  return (
    <article className={`student-feed-card ${item.kind}`}>
      {item.image && <figure className="feed-card-image"><img src={item.image} alt="" loading="lazy" /></figure>}
      <div className="feed-card-content">
        <div className="feed-card-meta"><span><CategoryIcon size={14} />{item.category}</span><small>{item.meta}</small></div>
        <h2>{item.title}</h2>
        <p>{item.description}</p>
        <div className="feed-reason"><Sparkles size={15} /><span>{item.reason}</span></div>
        <div className="feed-card-actions">
          <button className="feed-primary" onClick={onPrimary}>{primaryLabels[item.id]}<ArrowRight size={15} /></button>
          <button className={saved ? "saved" : ""} onClick={onSave} title={saved ? "取消收藏" : "收藏"}><Bookmark size={16} fill={saved ? "currentColor" : "none"} />{saved ? "已收藏" : "收藏"}</button>
          <button onClick={onHide} title="减少类似推荐"><ThumbsDown size={16} />不感兴趣</button>
          <button className="icon-only-action" title="分享"><Share2 size={16} /></button>
        </div>
      </div>
    </article>
  );
}

function FeedVisual({ variant, compact = false }) {
  const normalized = String(variant);
  const isHealth = normalized.includes("health");
  const isCourse = normalized.includes("course");
  const isGreen = normalized.includes("green");
  const isFamily = normalized.includes("family");
  const Icon = isHealth ? HeartHandshake : isCourse ? BookOpen : isGreen ? Compass : isFamily ? HeartHandshake : Users;
  const label = isHealth ? "公共健康项目" : isCourse ? "职业情境体验" : isGreen ? "交叉职业观察" : isFamily ? "家庭成长工作坊" : "校园体验活动";
  const className = isHealth ? "health" : isCourse ? "course" : isGreen ? "green" : isFamily ? "family" : "campus";
  return <div className={`feed-visual ${className} ${compact ? "compact" : ""}`} aria-hidden="true"><Icon size={compact ? 25 : 34} /><span>{label}</span><i /><b /></div>;
}

function ReflectionFeedCard({ item, value, onChange, onSave }) {
  return (
    <article className="reflection-feed-card">
      <div className="reflection-symbol"><Lightbulb size={21} /></div>
      <div>
        <div className="feed-card-meta"><span>成长记录</span><small>{item.meta}</small></div>
        <h2>{item.title}</h2>
        <p>{item.description}</p>
        <label><span>{item.reason}</span><textarea value={value} onChange={(event) => onChange(event.target.value)} placeholder="比如：我发现自己很喜欢先听懂别人的需要…" /></label>
        <button className="feed-primary" onClick={onSave}>保存这个发现<ArrowRight size={15} /></button>
      </div>
    </article>
  );
}

function StudentFeedRail({ student, tasks, onTaskAction, onOpenChat }) {
  const todayTask = tasks.find((task) => task.status !== "done") || tasks[0];
  return (
    <aside className="student-feed-rail">
      <section className="rail-card today-action-card">
        <div className="rail-card-title"><span>今天只做一件事</span><ListTodo size={17} /></div>
        <strong>{todayTask.title}</strong>
        <p>{todayTask.due} · {todayTask.meta}</p>
        <div className="rail-action-row"><button onClick={() => onTaskAction(todayTask.id, "complete")}><Check size={15} />完成</button><button onClick={() => onTaskAction(todayTask.id, "difficulty")}>遇到困难</button></div>
      </section>

      <section className="rail-card phase-rail-card">
        <div className="rail-card-title"><span>我的探索进度</span><strong>{student.phaseProgress}%</strong></div>
        <div className="progress-track"><span style={{ width: `${student.phaseProgress}%` }} /></div>
        <p>{student.phaseHint}</p>
      </section>

      <section className="rail-card compact-growth-card">
        <div className="rail-card-title"><span>最近的我</span><Radar size={17} /></div>
        <div className="compact-dimensions">
          {dimensionLabels.map((label, index) => <div key={label}><span>{label}</span><i><b style={{ width: `${student.dimensions[index]}%` }} /></i></div>)}
        </div>
        <button>看看我为什么变了<ChevronRight size={15} /></button>
      </section>

      <section className="rail-card aily-rail-card">
        <div className="chat-avatar"><Sparkles size={15} /></div>
        <div><strong>Aily 正在陪你探索</strong><p>小镜子、小教练和小雷达会根据你此刻的需要自动接话。</p><button className="aily-enter-button" onClick={onOpenChat}>进入对话<ArrowRight size={14} /></button></div>
      </section>

      <section className="feishu-behind-card">
        <Workflow size={18} />
        <div><strong>你的操作已在飞书中流转</strong><p>Aily、Task、Base 与教师待办正在后台协同。</p></div>
      </section>
    </aside>
  );
}

function AilyChatPage({ student, messages, tasks, onSend, onClose, onAddOpportunity, onSync }) {
  const [draft, setDraft] = useState("");
  const [activeTopic, setActiveTopic] = useState("今天的探索");
  const currentTask = tasks.find((task) => task.status !== "done") || tasks[0];
  const topics = [
    { title: "今天的探索", preview: "医学和设计，不急着二选一", time: "刚刚" },
    { title: "医学与设计", preview: "两个方向的真实任务有什么不同", time: "昨天" },
    { title: "行动支持", preview: "把任务缩小到可以开始的程度", time: "7 月 17 日" },
  ];
  const quickPrompts = ["帮我比较两个方向", "给我一个今天能做的行动", "我还是有点犹豫"];

  function submit(event) {
    event.preventDefault();
    if (!draft.trim()) return;
    onSend(draft);
    setDraft("");
  }

  function createConversation() {
    setActiveTopic("新的探索");
    onSync("学生新建 Aily 成长对话", ["Aily 创建会话上下文", "保存新 conversation_id", "继承最小画像摘要"]);
  }

  function addChatAction() {
    onAddOpportunity({
      ...opportunities[0],
      id: "medical-dialogue",
      title: "医患沟通情境模拟",
      type: "互动课程",
    });
  }

  return (
    <div className="aily-chat-page">
      <header className="chat-page-header">
        <button className="chat-back-button" onClick={onClose}><ArrowLeft size={17} />返回今天</button>
        <div className="chat-page-title"><div className="chat-avatar large"><Sparkles size={18} /></div><div><h1>和 Aily 聊聊</h1><span><i />在线 · 会根据需要切换小镜子、小教练、小雷达</span></div></div>
        <button className="icon-button" title="更多对话设置"><MoreHorizontal size={19} /></button>
      </header>

      <div className="aily-chat-workspace">
        <aside className="chat-history-rail">
          <button className="new-chat-button" onClick={createConversation}><Plus size={16} />开始新对话</button>
          <span className="chat-rail-label">最近对话</span>
          <div className="chat-topic-list">
            {topics.map((topic) => <button key={topic.title} className={activeTopic === topic.title ? "active" : ""} onClick={() => setActiveTopic(topic.title)}><div><strong>{topic.title}</strong><small>{topic.time}</small></div><p>{topic.preview}</p></button>)}
          </div>
          <div className="chat-history-note"><LockKeyhole size={15} /><p>只有获得授权的成长线索会进入画像；原始对话不会直接变成分数。</p></div>
        </aside>

        <section className="chat-conversation-panel">
          <div className="chat-conversation-heading"><div><span>当前话题</span><strong>{activeTopic}</strong></div><div className="chat-skill-legend"><span><Eye size={13} />小镜子</span><span><ClipboardCheck size={13} />小教练</span><span><Radar size={13} />小雷达</span></div></div>
          <div className="full-chat-stream">
            <div className="chat-date-divider"><span>今天</span></div>
            {messages.map((message) => (
              <div className={`full-chat-message ${message.sender}`} key={message.id}>
                {message.sender === "aily" ? <div className="chat-avatar"><Sparkles size={15} /></div> : <div className="student-chat-avatar">{student.name.slice(0, 1)}</div>}
                <div className="full-chat-bubble">
                  {message.skill && <span className="message-skill">{message.skill}</span>}
                  <p>{message.text}</p>
                  {message.action && <div className="chat-action-card"><div className="chat-action-icon"><BookOpen size={18} /></div><div><strong>医患沟通情境模拟</strong><span>约 25 分钟 · 可验证沟通投入与压力感受</span></div><button onClick={addChatAction}>加入行动</button></div>}
                </div>
              </div>
            ))}

            <div className="chat-comparison-card">
              <div className="comparison-title"><Compass size={17} /><div><strong>不用现在二选一</strong><span>先比较两种方向里，你真正享受的任务</span></div></div>
              <div className="comparison-columns"><div><span>医学健康</span><strong>理解信息、回应情绪、承担责任</strong><small>适合验证：直接帮助人的过程是否让你投入</small></div><div><span>服务设计</span><strong>发现需求、组织信息、改善体验</strong><small>适合验证：把复杂问题变得更易用是否让你投入</small></div></div>
            </div>
          </div>

          <div className="chat-composer-zone">
            <div className="chat-quick-prompts">{quickPrompts.map((prompt) => <button key={prompt} onClick={() => onSend(prompt)}>{prompt}</button>)}</div>
            <form className="full-chat-composer" onSubmit={submit}>
              <div className="composer-tools"><button type="button" title="添加附件"><Paperclip size={17} /></button><button type="button" title="上传图片"><ImageIcon size={17} /></button><button type="button" title="语音输入"><Mic size={17} /></button></div>
              <textarea value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="可以说你的犹豫、好奇，或者刚刚发生的一件小事…" />
              <button className="composer-send" type="submit" title="发送"><Send size={18} /></button>
            </form>
            <span className="composer-sync-note"><Workflow size={13} />对话由 Aily 处理；只有明确的行动与有效证据会流转至 Task 和 Base</span>
          </div>
        </section>

        <aside className="chat-context-rail">
          <section><div className="context-section-title"><span>当前探索方向</span><Compass size={16} /></div><div className="direction-context"><span>医学健康</span><i style={{ width: "82%" }} /><small>证据较丰富</small></div><div className="direction-context"><span>服务设计</span><i style={{ width: "68%" }} /><small>建议继续体验</small></div></section>
          <section><div className="context-section-title"><span>今天的行动</span><ListTodo size={16} /></div><strong className="context-task-title">{currentTask.title}</strong><p>{currentTask.due}</p><button onClick={addChatAction}>查看行动详情<ChevronRight size={14} /></button></section>
          <section><div className="context-section-title"><span>最近证据</span><ClipboardCheck size={16} /></div>{student.latestEvidence.slice(0, 2).map((item) => <div className="context-evidence" key={item.title}><i /><div><strong>{item.title}</strong><span>{item.time}</span></div></div>)}</section>
          <section className="chat-feishu-context"><Workflow size={17} /><div><strong>已同步飞书</strong><p>Aily 保存会话事件；确认行动后创建 Task；有效反馈进入 Base 证据表。</p></div></section>
        </aside>
      </div>
    </div>
  );
}

function ProfilePanel({ student }) {
  return (
    <Panel
      className="profile-panel"
      title="六维动态画像"
      action={
        <div className="confidence-label">
          <ShieldCheck size={15} />
          置信度 {student.confidence}%
        </div>
      }
    >
      <div className="profile-layout">
        <RadarChart values={student.dimensions} />
        <div className="profile-details">
          <div>
            <span className="section-kicker">当前最突出</span>
            <div className="trait-list">
              {student.topTraits.map((trait) => (
                <span key={trait}>{trait}</span>
              ))}
            </div>
          </div>
          <div className="evidence-mini-list">
            <span className="section-kicker">最新证据</span>
            {student.latestEvidence.slice(0, 2).map((item) => (
              <div className="evidence-mini-item" key={item.title}>
                <span className={`evidence-dot ${item.weight === "高" ? "high" : "medium"}`} />
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.time} · {item.type}证据</span>
                </div>
              </div>
            ))}
          </div>
          <button className="text-link">
            查看证据与变化 <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </Panel>
  );
}

function RadarChart({ values }) {
  const center = 132;
  const maxRadius = 88;
  const angleStep = (Math.PI * 2) / values.length;
  const startAngle = -Math.PI / 2;

  function point(index, ratio) {
    const angle = startAngle + angleStep * index;
    return [center + Math.cos(angle) * maxRadius * ratio, center + Math.sin(angle) * maxRadius * ratio];
  }

  const rings = [0.25, 0.5, 0.75, 1];
  const dataPoints = values.map((value, index) => point(index, value / 100));
  const polygon = dataPoints.map((item) => item.join(",")).join(" ");

  return (
    <div className="radar-wrap">
      <svg viewBox="0 0 264 264" role="img" aria-label="六维成长画像雷达图">
        {rings.map((ratio) => (
          <polygon
            key={ratio}
            points={values.map((_, index) => point(index, ratio).join(",")).join(" ")}
            className="radar-ring"
          />
        ))}
        {values.map((_, index) => {
          const [x, y] = point(index, 1);
          return <line key={index} x1={center} y1={center} x2={x} y2={y} className="radar-axis" />;
        })}
        <polygon points={polygon} className="radar-data" />
        {dataPoints.map(([x, y], index) => (
          <circle key={index} cx={x} cy={y} r="3.4" className="radar-point" />
        ))}
        {dimensionLabels.map((label, index) => {
          const [x, y] = point(index, 1.24);
          return (
            <text key={label} x={x} y={y} className="radar-label" textAnchor="middle" dominantBaseline="middle">
              {label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

function AilyPanel({ messages, onSend }) {
  const [draft, setDraft] = useState("");

  function submit(event) {
    event.preventDefault();
    onSend(draft);
    setDraft("");
  }

  return (
    <Panel className="aily-panel" title="Aily 成长伙伴" action={<span className="online-label"><span />在线</span>}>
      <div className="skills-strip">
        <span><Eye size={14} />小镜子</span>
        <span><ClipboardCheck size={14} />小教练</span>
        <span><Radar size={14} />小雷达</span>
      </div>
      <div className="chat-stream">
        {messages.slice(-5).map((message) => (
          <div className={`chat-message ${message.sender}`} key={message.id}>
            {message.sender === "aily" && <div className="chat-avatar"><Sparkles size={15} /></div>}
            <div className="chat-bubble">
              {message.skill && <span className="message-skill">{message.skill}</span>}
              <p>{message.text}</p>
              {message.action && (
                <div className="inline-action">
                  <div>
                    <strong>医患沟通情境模拟</strong>
                    <span>约 25 分钟 · 可沉淀 3 类证据</span>
                  </div>
                  <button onClick={() => onSend("把这个任务加入行动清单")}>加入行动</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="quick-prompts">
        {["我适合什么方向？", "推荐一个探索机会", "我遇到困难了"].map((prompt) => (
          <button key={prompt} onClick={() => onSend(prompt)}>{prompt}</button>
        ))}
      </div>
      <form className="chat-input" onSubmit={submit}>
        <button type="button" className="icon-button" aria-label="添加附件" title="添加附件">
          <Paperclip size={17} />
        </button>
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="和 Aily 说说你的想法…"
          aria-label="给 Aily 发送消息"
        />
        <button className="send-button" type="submit" aria-label="发送消息">
          <Send size={17} />
        </button>
      </form>
    </Panel>
  );
}

function ProfilePage({ student, onStudentChange, studentId }) {
  return (
    <div className="page-stack">
      <PageHeading
        title="成长画像"
        description="每一个分数都能追溯到证据、来源、时间和规则版本。"
        action={<StudentSelector value={studentId} onChange={onStudentChange} />}
      />
      <div className="profile-page-grid">
        <ProfilePanel student={student} />
        <Panel title="画像变化">
          <TrendChart />
          <div className="trend-note">
            <TrendingUp size={18} />
            <div>
              <strong>行动力近 30 天提升 9 分</strong>
              <span>主要来自 3 次自主确认行动和 2 次完整反馈。</span>
            </div>
          </div>
        </Panel>
      </div>
      <Panel title="完整证据链" action={<TextButton label="导出成长档案" icon={FileText} />}>
        <EvidenceTable evidence={student.latestEvidence} />
      </Panel>
    </div>
  );
}

function ActionsPage({ tasks, onTaskAction }) {
  const completed = tasks.filter((task) => task.status === "done").length;
  return (
    <div className="page-stack">
      <PageHeading
        title="行动中心"
        description="行动由学生确认并安排时间，到期必须反馈结果或说明困难。"
        action={<button className="primary-button"><Plus size={17} />新建行动</button>}
      />
      <div className="metric-row">
        <MetricCard label="进行中" value={tasks.filter((task) => task.status === "doing").length} note="按计划推进" icon={Clock3} tone="blue" />
        <MetricCard label="等待反馈" value={tasks.filter((task) => task.status === "feedback").length} note="完成后待复盘" icon={MessageSquareText} tone="orange" />
        <MetricCard label="已完成" value={completed} note="已沉淀为证据" icon={CircleCheckBig} tone="green" />
        <MetricCard label="遇到困难" value={tasks.filter((task) => task.status === "blocked").length} note="需要支持" icon={AlertTriangle} tone="coral" />
      </div>
      <Panel title="全部行动" action={<TextButton label="同步飞书 Task" icon={RefreshCw} />}>
        <TaskList tasks={tasks} onTaskAction={onTaskAction} />
      </Panel>
    </div>
  );
}

function TaskList({ tasks, onTaskAction, compact = false }) {
  const statusMap = {
    todo: { label: "待安排", className: "neutral", icon: CircleDashed },
    doing: { label: "进行中", className: "blue", icon: Clock3 },
    feedback: { label: "待反馈", className: "orange", icon: MessageSquareText },
    done: { label: "已完成", className: "green", icon: CheckCircle2 },
    blocked: { label: "遇到困难", className: "coral", icon: AlertTriangle },
  };

  return (
    <div className={`task-list ${compact ? "compact" : ""}`}>
      {tasks.map((task) => {
        const status = statusMap[task.status];
        const StatusIcon = status.icon;
        return (
          <div className="task-row" key={task.id}>
            <button
              className={`task-check ${task.status === "done" ? "checked" : ""}`}
              onClick={() => onTaskAction(task.id, "complete")}
              aria-label={`完成任务：${task.title}`}
            >
              {task.status === "done" && <Check size={15} />}
            </button>
            <div className="task-copy">
              <strong>{task.title}</strong>
              <span>{task.meta}</span>
            </div>
            <div className="task-due">
              <CalendarDays size={14} />
              <span>{task.due}</span>
            </div>
            <div className={`status-label ${status.className}`}>
              <StatusIcon size={14} />
              {status.label}
            </div>
            {!compact && task.status !== "done" && (
              <div className="row-actions">
                <button onClick={() => onTaskAction(task.id, "difficulty")}>遇到困难</button>
                <button onClick={() => onTaskAction(task.id, "reschedule")}>延期</button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function OpportunitiesPage({ onAddOpportunity }) {
  return (
    <div className="page-stack">
      <PageHeading
        title="机会图谱"
        description="先过滤时间、年龄与安全门槛，再根据画像证据进行匹配和解释。"
        action={<button className="secondary-button"><RefreshCw size={17} />刷新匹配</button>}
      />
      <div className="filter-bar">
        <button className="active">全部机会</button>
        <button>互动课程</button>
        <button>项目实践</button>
        <button>导师活动</button>
        <button>线下体验</button>
      </div>
      <div className="opportunity-grid">
        {opportunities.map((item) => <OpportunityCard key={item.id} item={item} onAdd={onAddOpportunity} />)}
      </div>
      <Panel title="为什么这样推荐">
        <div className="explain-grid">
          <ExplainItem icon={ShieldCheck} title="先过硬门槛" text="年龄、时间、地点、资质和安全条件不满足的机会不会进入排序。" />
          <ExplainItem icon={Radar} title="证据参与匹配" text="使用当前画像快照、证据置信度和方向缺口，不读取无关敏感原文。" />
          <ExplainItem icon={RefreshCw} title="结果用于校准" text="采纳、完成、困难和更换都会回流，帮助后续调整推荐参数。" />
        </div>
      </Panel>
    </div>
  );
}

function OpportunityList({ items, onAdd, compact = false }) {
  return (
    <div className={`opportunity-list ${compact ? "compact" : ""}`}>
      {items.map((item) => (
        <div className="opportunity-row" key={item.id}>
          <div className={`match-badge ${item.color}`}>
            <strong>{item.match}%</strong>
            <span>匹配</span>
          </div>
          <div className="opportunity-copy">
            <div className="opportunity-meta"><span>{item.type}</span><span>{item.duration}</span></div>
            <strong>{item.title}</strong>
            <p>{item.reason}</p>
          </div>
          <button className="small-primary-button" onClick={() => onAdd(item)}>加入探索</button>
        </div>
      ))}
    </div>
  );
}

function OpportunityCard({ item, onAdd }) {
  return (
    <article className="opportunity-card">
      <div className="opportunity-card-top">
        <div className={`match-badge ${item.color}`}>
          <strong>{item.match}%</strong>
          <span>匹配</span>
        </div>
        <span>{item.type} · {item.duration}</span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.reason}</p>
      <div className="tag-row">
        {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
      </div>
      <button className="primary-button full-width" onClick={() => onAdd(item)}>
        加入探索 <ArrowRight size={16} />
      </button>
    </article>
  );
}

function TeacherPages({ page, alerts, onResolve }) {
  if (page === "queue") return <TeacherQueue alerts={alerts} onResolve={onResolve} />;
  if (page === "interview") return <InterviewPage />;
  if (page === "resources") return <ResourceGovernance role="teacher" />;
  if (page === "data") return <DataFlowPage />;
  return <TeacherDashboard alerts={alerts} onResolve={onResolve} />;
}

function TeacherDashboard({ alerts, onResolve }) {
  return (
    <div className="page-stack">
      <PageHeading
        title="陈老师，今天需要关注 3 名学生"
        description="AI 已整理必要上下文，教育判断与沟通仍由你完成。"
        action={<button className="primary-button"><CalendarDays size={17} />安排面谈</button>}
      />
      <div className="metric-row">
        <MetricCard label="待处理支持" value={alerts.length} note="1 项需两小时内处理" icon={AlertTriangle} tone="coral" />
        <MetricCard label="阶段包待审核" value="8" note="本周新增 5 份" icon={ClipboardCheck} tone="blue" />
        <MetricCard label="行动闭环率" value="74%" note="较上周提升 6%" icon={TrendingUp} tone="teal" />
        <MetricCard label="本周已面谈" value="12" note="平均准备时间 4 分钟" icon={UserCheck} tone="green" />
      </div>
      <div className="teacher-grid">
        <Panel title="学生支持队列" action={<TextButton label="查看全部" />}>
          <AlertList alerts={alerts.slice(0, 3)} onResolve={onResolve} />
        </Panel>
        <Panel title="Aily 教师助手" action={<span className="online-label"><span />在线</span>}>
          <div className="teacher-assistant">
            <div className="assistant-answer">
              <div className="chat-avatar"><Sparkles size={15} /></div>
              <p>陈思语的困难主要集中在任务拆解和自我评价。建议先确认压力来源，再决定是否面谈。我已经准备了 4 个开放式问题。</p>
            </div>
            <div className="interview-preview">
              <span>面谈准备</span>
              <strong>陈思语 · 15 分钟支持对话</strong>
              <ul>
                <li>最近哪一步最难开始？</li>
                <li>是任务本身困难，还是担心结果不好？</li>
                <li>需要老师提供哪一种支持？</li>
              </ul>
              <button className="secondary-button">打开完整提纲</button>
            </div>
          </div>
        </Panel>
      </div>
      <Panel title="班级成长概览" action={<TextButton label="导出周报" icon={FileText} />}>
        <ClassTable rows={classRows.slice(0, 3)} />
      </Panel>
    </div>
  );
}

function TeacherQueue({ alerts, onResolve }) {
  return (
    <div className="page-stack">
      <PageHeading title="学生支持队列" description="按风险等级、人工 SLA 和证据充分度排序，避免教师被无效预警淹没。" />
      <div className="filter-bar">
        <button className="active">全部 {alerts.length}</button>
        <button>两小时内</button>
        <button>本周处理</button>
        <button>待复查</button>
      </div>
      <Panel title="待处理事项">
        <AlertList alerts={alerts} onResolve={onResolve} expanded />
      </Panel>
    </div>
  );
}

function AlertList({ alerts, onResolve, expanded = false }) {
  return (
    <div className={`alert-list ${expanded ? "expanded" : ""}`}>
      {alerts.length === 0 && (
        <div className="empty-state">
          <CircleCheckBig size={30} />
          <strong>当前队列已处理完毕</strong>
          <span>新的困难反馈或风险信号会自动进入这里。</span>
        </div>
      )}
      {alerts.map((alert) => (
        <div className="alert-row" key={alert.id}>
          <span className={`alert-level ${alert.level}`} />
          <div className="student-avatar">{alert.student.slice(0, 1)}</div>
          <div className="alert-copy">
            <div><strong>{alert.student}</strong><span>{alert.className}</span></div>
            <h4>{alert.title}</h4>
            <p>{alert.detail}</p>
          </div>
          <div className="alert-sla">
            <Clock3 size={14} />{alert.sla}
          </div>
          <div className="row-actions">
            <button>查看证据</button>
            <button className="primary-inline" onClick={() => onResolve(alert.id)}>记录处理</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function InterviewPage() {
  return (
    <div className="page-stack">
      <PageHeading title="面谈助手" description="AI 负责准备上下文、建议问题和记录模板，教师决定是否面谈以及如何处理。" />
      <div className="interview-grid">
        <Panel title="选择学生">
          <div className="student-search"><Search size={17} /><input placeholder="搜索学生姓名或班级" /></div>
          {["陈思语", "周昊", "许安然"].map((name, index) => (
            <button className={`student-choice ${index === 0 ? "active" : ""}`} key={name}>
              <span>{name.slice(0, 1)}</span>
              <div><strong>{name}</strong><small>高一（{index + 1}）班</small></div>
              <ChevronRight size={16} />
            </button>
          ))}
        </Panel>
        <Panel title="陈思语 · 面谈准备卡" action={<TextButton label="重新生成" icon={RefreshCw} />}>
          <div className="interview-document">
            <section><span>必要背景</span><p>连续两次任务反馈“遇到困难”，近期自我评价明显降低；无危机级信号，AI 已提供基础情绪支持。</p></section>
            <section><span>建议目标</span><p>区分任务负担、执行障碍和自我否定，帮助学生确定一个可接受的下一步。</p></section>
            <section><span>开放式问题</span><ol><li>最近哪一步最难开始？</li><li>你更担心做不完，还是担心做得不好？</li><li>如果把任务缩小一半，你愿意保留哪一部分？</li></ol></section>
            <section><span>教师回填</span><div className="response-options"><button>提供任务拆解</button><button>安排后续面谈</button><button>转介专业支持</button></div></section>
          </div>
        </Panel>
      </div>
    </div>
  );
}

function ManagerPages({ page }) {
  if (page === "classes") return <ClassAnalysisPage />;
  if (page === "resources") return <ResourceGovernance role="manager" />;
  if (page === "quality") return <ModelQualityPage />;
  if (page === "integration") return <IntegrationPage />;
  return <ManagerDashboard />;
}

function ManagerDashboard() {
  return (
    <div className="page-stack">
      <PageHeading
        title="学生成长服务数据总览"
        description="管理端只展示脱敏聚合结果，用于判断服务效果、资源质量和运行风险。"
        action={<button className="secondary-button"><FileText size={17} />生成月报</button>}
      />
      <div className="metric-row">
        {managerMetrics.map((metric) => (
          <MetricCard key={metric.label} label={metric.label} value={metric.value} note={`${metric.delta} 较上期`} icon={TrendingUp} tone={metric.tone} />
        ))}
      </div>
      <div className="manager-grid">
        <Panel title="成长闭环趋势" action={<div className="date-selector">近 12 周 <ChevronDown size={14} /></div>}>
          <AreaChart />
        </Panel>
        <Panel title="服务健康度">
          <HealthList />
        </Panel>
      </div>
      <Panel title="班级运行情况" action={<TextButton label="查看完整分析" />}>
        <ClassTable rows={classRows} />
      </Panel>
    </div>
  );
}

function ClassAnalysisPage() {
  return (
    <div className="page-stack">
      <PageHeading title="班级分析" description="比较参与、行动和支持情况，不用单一排名定义班级或学生。" />
      <Panel title="各班级服务漏斗">
        <ClassTable rows={classRows} />
      </Panel>
      <div className="two-panel-grid">
        <Panel title="主要流失节点"><FunnelBars /></Panel>
        <Panel title="教师支持负荷"><TeacherLoad /></Panel>
      </div>
    </div>
  );
}

function ClassTable({ rows }) {
  return (
    <div className="data-table-wrap">
      <table className="data-table">
        <thead><tr><th>班级</th><th>激活率</th><th>有效闭环率</th><th>确认行动</th><th>待处理预警</th><th /></tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.className}>
              <td><strong>{row.className}</strong></td>
              <td>{row.active}%</td>
              <td><div className="table-progress"><span style={{ width: `${row.closure}%` }} /></div><strong>{row.closure}%</strong></td>
              <td>{row.actions}</td>
              <td><span className={row.alerts >= 5 ? "table-alert high" : "table-alert"}>{row.alerts}</span></td>
              <td><button className="icon-button" aria-label={`查看${row.className}`}><ChevronRight size={16} /></button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ResourceGovernance({ role }) {
  const resources = [
    { name: "医患沟通情境模拟", type: "互动课程", owner: "生涯课程组", updated: "2 天前", status: "已发布" },
    { name: "服务设计体验营", type: "项目实践", owner: "第二课堂组", updated: "5 天前", status: "待复审" },
    { name: "人工智能岗位图谱", type: "职业内容", owner: "内容运营组", updated: "12 天前", status: "已发布" },
    { name: "工程实验室开放日", type: "线下活动", owner: "校外实践组", updated: "今天", status: "安全审核" },
  ];
  return (
    <div className="page-stack">
      <PageHeading
        title={role === "teacher" ? "资源审核" : "资源治理"}
        description="课程、职业、专业、导师、活动和实践机会均保留来源、版本、审核人与有效期。"
        action={<button className="primary-button"><Plus size={17} />新增资源</button>}
      />
      <div className="metric-row">
        <MetricCard label="已发布资源" value="286" note="覆盖 18 个方向族" icon={Layers3} tone="teal" />
        <MetricCard label="本月待复审" value="21" note="7 条将在一周内到期" icon={Clock3} tone="orange" />
        <MetricCard label="高风险审核率" value="100%" note="线下实践全部人工复核" icon={ShieldCheck} tone="green" />
        <MetricCard label="学生有效反馈" value="438" note="用于识别低质量内容" icon={MessageSquareText} tone="blue" />
      </div>
      <Panel title="资源台账" action={<TextButton label="批量复审" icon={ClipboardCheck} />}>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead><tr><th>资源名称</th><th>类型</th><th>责任人</th><th>最近更新</th><th>状态</th><th /></tr></thead>
            <tbody>{resources.map((item) => <tr key={item.name}><td><strong>{item.name}</strong></td><td>{item.type}</td><td>{item.owner}</td><td>{item.updated}</td><td><span className={`resource-status ${item.status === "已发布" ? "published" : "review"}`}>{item.status}</span></td><td><button className="icon-button"><ChevronRight size={16} /></button></td></tr>)}</tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

function ModelQualityPage() {
  return (
    <div className="page-stack">
      <PageHeading title="模型与证据质量" description="分数不是固定答案，参数需要用推荐结果、行动采纳和人工审核持续校准。" />
      <div className="metric-row">
        <MetricCard label="证据可追溯率" value="100%" note="无 source_ref 不计分" icon={ShieldCheck} tone="green" />
        <MetricCard label="学生纠错率" value="6.8%" note="处于观察区间" icon={RefreshCw} tone="blue" />
        <MetricCard label="预警误报率" value="11.4%" note="低于 15% 目标" icon={AlertTriangle} tone="orange" />
        <MetricCard label="高权重审核率" value="100%" note="未审核不进正式快照" icon={UserCheck} tone="teal" />
      </div>
      <div className="two-panel-grid">
        <Panel title="参数校准逻辑"><CalibrationFlow /></Panel>
        <Panel title="版本运行状态"><VersionList /></Panel>
      </div>
    </div>
  );
}

function IntegrationPage() {
  return (
    <div className="page-stack">
      <PageHeading title="飞书接入可行性" description="协同入口直接复用飞书，证据计算与高频事件由独立服务承载。" />
      <div className="integration-layout">
        <Panel title="能力映射">
          <div className="mapping-list">
            {feishuMappings.map((item) => (
              <div className="mapping-row" key={item.label}>
                <div><span>{item.label}</span><strong>{item.value}</strong></div>
                <span className={item.status === "可接入" ? "ready" : item.status === "需租户" ? "tenant" : "develop"}>{item.status}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="推荐部署边界">
          <ArchitectureDiagram />
        </Panel>
      </div>
      <div className="notice-box">
        <Info size={18} />
        <p><strong>当前 Demo 使用模拟适配层。</strong>接入真实飞书时，需要海亮租户提供 Aily、Base、Task、卡片回调、组织架构和应用权限；学生画像计算、匹配与事件幂等仍建议部署在独立业务服务中。</p>
      </div>
    </div>
  );
}

function ParentPages({ page, authorized, onAuthorizationChange, onSync }) {
  if (page === "support") return <ParentSupportPage onSync={onSync} />;
  if (page === "activities") return <ParentActivitiesPage onSync={onSync} />;
  if (page === "privacy") return <PrivacyPage authorized={authorized} onChange={onAuthorizationChange} />;
  return <ParentDashboard authorized={authorized} onSync={onSync} />;
}

function ParentDashboard({ authorized, onSync }) {
  if (!authorized) return <ParentLocked />;
  return (
    <div className="parent-story-page">
      <div className="parent-story-heading">
        <div><span>{parentReport.period}</span><h1>{parentReport.student}最近的成长故事</h1><p>先看看她真实经历了什么，再决定这周怎样陪伴。</p></div>
        <div className="parent-privacy-note"><LockKeyhole size={15} />仅展示已授权内容</div>
      </div>

      <div className="parent-story-layout">
        <section className="parent-story-feed">
          <article className="weekly-story-summary">
            <div className="parent-summary-icon"><HeartHandshake size={23} /></div>
            <div><span>这一周，知夏从“觉得有意义”走到了第一次真实验证</span><p>{parentReport.summary}</p></div>
          </article>

          <ParentStoryItem
            date="今天"
            icon={BookOpen}
            image="/assets/health-project.jpg"
            title="她完成了一张公共健康传播海报"
            body="知夏在访谈和整理他人需求时投入得比视觉制作更久。系统没有把这次作品直接变成结论，而是把它记录为“同理心、表达和社会价值”的一组新证据。"
            insight="她说：我发现自己喜欢先听懂别人真正担心什么。"
            action="回应这个发现"
            onAction={() => onSync("家长回应学生的成长发现", ["记录家长支持行为", "生成家庭沟通建议", "不写入学生画像评分"])}
          />

          <ParentStoryItem
            date="昨天"
            icon={UserCheck}
            title="陈老师确认了一个小变化"
            body="最近三次任务中，知夏开始主动说明自己卡在哪里，而不是直接放弃。这意味着她的求助意愿正在形成。"
            insight="老师建议：这周先肯定她愿意说明困难，不急着替她解决。"
            action="查看教师建议"
            onAction={() => onSync("家长查看教师建议", ["读取授权后的教师摘要", "记录建议已读", "教师端不展示家长浏览细节"])}
          />

          <ParentStoryItem
            date="7 月 22 日"
            icon={ListTodo}
            title="下一步由她自己选择：医患沟通情境模拟"
            body="这是知夏自己确认的 25 分钟体验。完成后，她会比较自己喜欢的是医学知识，还是与人沟通和提供帮助的过程。"
            insight="你不需要监督完成过程，晚上可以问：哪一刻最像真实工作？"
            action="加入家庭日历"
            onAction={() => onSync("家长把学生行动加入家庭日历", ["读取学生已授权日程", "创建家长日历提醒", "不修改学生 Task"])}
          />

          <ParentStoryItem
            date="本周五"
            icon={Megaphone}
            image="/assets/campus-activity.jpg"
            title="学校职业体验开放日"
            body="医学、工程、设计和社会服务四个主题空间同时开放。知夏计划体验医学和设计，并保留一个反向探索区域。"
            insight="学校提醒：活动已完成安全审核，家长无需额外报名。"
            action="查看活动安排"
            onAction={() => onSync("家长查看学校活动", ["读取 Base 活动台账", "校验家长可见范围", "记录通知已读"])}
          />

          <article className="family-prompt-card">
            <div><Lightbulb size={21} /></div>
            <section><span>本周可以这样聊</span><strong>“这次任务里，哪一刻让你觉得自己真的帮到了别人？”</strong><p>比“以后到底选什么”更容易让孩子说出真实感受。</p></section>
            <button onClick={() => onSync("家长收藏家庭沟通建议", ["Base 记录建议收藏", "后续减少重复推送"])}><Bookmark size={16} />收藏</button>
          </article>
        </section>

        <ParentStoryRail authorized={authorized} />
      </div>
    </div>
  );
}

function ParentStoryItem({ date, icon: Icon, image, title, body, insight, action, onAction }) {
  return (
    <article className="parent-story-item">
      <div className="story-timeline"><span>{date}</span><i><Icon size={16} /></i></div>
      <div className="story-content">
        {image && <FeedVisual variant={image} compact />}
        <h2>{title}</h2>
        <p>{body}</p>
        <blockquote>{insight}</blockquote>
        <button onClick={onAction}>{action}<ChevronRight size={15} /></button>
      </div>
    </article>
  );
}

function ParentStoryRail({ authorized }) {
  return (
    <aside className="parent-story-rail">
      <section className="rail-card parent-trend-card">
        <span>一句话看趋势</span>
        <strong>她正在从“感兴趣”走向“愿意亲自验证”。</strong>
        <p>方向还没有定下来，但行动和表达正在变得更具体。</p>
      </section>
      <section className="rail-card parent-simple-changes">
        <div className="rail-card-title"><span>最近三个变化</span><Activity size={17} /></div>
        {parentReport.changes.map((item) => <div key={item.label}><i /><span><strong>{item.label}</strong><small>{item.note}</small></span></div>)}
      </section>
      <section className="rail-card next-date-card">
        <div className="action-date"><span>07</span><strong>22</strong></div>
        <div><span>下一个重要日期</span><strong>医患沟通情境模拟</strong><p>学生已自主确认</p></div>
      </section>
      <section className="parent-auth-card">
        <LockKeyhole size={17} />
        <div><strong>{authorized ? "阶段报告已授权" : "报告未授权"}</strong><p>不包含原始对话、心理记录和教师内部备注。</p></div>
      </section>
      <section className="feishu-behind-card">
        <Workflow size={18} />
        <div><strong>这份报告由飞书自动协同生成</strong><p>Base 汇总证据，教师确认摘要，授权后再推送家长。</p></div>
      </section>
    </aside>
  );
}

function ParentChangesPage() {
  return (
    <div className="page-stack parent-page">
      <PageHeading title="本周变化" description="关注趋势与证据，不把单次分数变化当成对孩子的定义。" />
      <div className="profile-page-grid">
        <Panel title="六维变化趋势"><TrendChart /></Panel>
        <Panel title="变化从哪里来">
          <div className="change-source-list">
            <ExplainItem icon={ClipboardCheck} title="真实作品" text="公共健康传播海报完成后，表达与社会价值证据增强。" />
            <ExplainItem icon={MessageSquareText} title="学生反馈" text="能够主动表达顾虑，决策准备度和求助意愿提升。" />
            <ExplainItem icon={UserCheck} title="教师评价" text="课堂观察只作为一个来源，不单独决定画像。" />
          </div>
        </Panel>
      </div>
    </div>
  );
}

function ParentActivitiesPage({ onSync }) {
  return (
    <div className="page-stack parent-page">
      <PageHeading title="学校活动" description="只推送与孩子当前探索相关、已经学校审核且需要家长知情的活动。" />
      <div className="parent-activity-list">
        <article><FeedVisual variant="campus-activity" compact /><div><span>本周五 · 校内</span><h2>职业体验开放日</h2><p>医学、工程、设计和社会服务四个主题空间开放，知夏计划选择两个区域体验。</p><button onClick={() => onSync("家长查看开放日安排", ["读取 Base 活动台账", "记录家长通知已读"])}>查看安排<ChevronRight size={15} /></button></div></article>
        <article><FeedVisual variant="family-workshop" compact /><div><span>7 月 28 日 · 线上</span><h2>家长成长对话工作坊</h2><p>用真实经历替代职业追问，学习三种不会给孩子增加压力的沟通方式。</p><button onClick={() => onSync("家长报名成长对话工作坊", ["消息卡片确认报名", "Base 更新参与名单", "日历创建提醒"])}>报名参加<ChevronRight size={15} /></button></div></article>
      </div>
    </div>
  );
}

function ParentSupportPage({ onSync }) {
  return (
    <div className="page-stack parent-page">
      <PageHeading title="家庭行动建议" description="把“替孩子做决定”改成“为孩子的探索创造条件”。" />
      <Panel title="本周建议">
        <div className="support-list large">
          {parentReport.support.map((item, index) => <div key={item}><span>{index + 1}</span><p>{item}</p><button onClick={() => onSync("家长标记支持建议已读", ["Base 更新建议状态", "Aily 调整后续推送频率"])}>标记已读</button></div>)}
        </div>
      </Panel>
      <div className="notice-box teal"><Lightbulb size={18} /><p><strong>一个判断原则：</strong>先问孩子经历了什么、发现了什么，再问下一步想尝试什么；不要急着把兴趣追问成最终职业。</p></div>
    </div>
  );
}

function PrivacyPage({ authorized, onChange }) {
  return (
    <div className="page-stack parent-page">
      <PageHeading title="数据授权" description="家长端采用目的授权和最小可见原则，学生可以查看和调整共享范围。" />
      <Panel title="当前授权状态">
        <div className="privacy-control">
          <div className={`privacy-icon ${authorized ? "active" : ""}`}><LockKeyhole size={23} /></div>
          <div><strong>{authorized ? "阶段成长报告已授权" : "阶段成长报告未授权"}</strong><p>授权范围：成长趋势、行动摘要、家庭支持建议；不包括原始对话、心理记录和教师内部备注。</p></div>
          <label className="switch"><input type="checkbox" checked={authorized} onChange={(event) => onChange(event.target.checked)} /><span /></label>
        </div>
        <div className="permission-list">
          {["成长维度趋势", "完成行动摘要", "家庭支持建议"].map((item) => <div key={item}><CheckCircle2 size={17} />{item}<span>可见</span></div>)}
          {["Aily 原始对话", "心理风险记录", "教师内部备注"].map((item) => <div className="denied" key={item}><X size={17} />{item}<span>不可见</span></div>)}
        </div>
      </Panel>
    </div>
  );
}

function ParentLocked() {
  return (
    <div className="locked-page"><div><LockKeyhole size={34} /><h2>报告暂未授权</h2><p>学生或学校完成授权后，家长可以查看阶段趋势与支持建议。</p></div></div>
  );
}

function DataFlowPage() {
  return (
    <div className="page-stack">
      <PageHeading title="数据流转与画像更新" description="原始事件不会直接变成分数，必须经过清洗、证据映射、审核和版本化聚合。" />
      <DataPipeline />
      <div className="flow-detail-grid">
        {[
          { icon: Database, title: "1. RawEvent 原始事件", text: "保存发生了什么：对话、点击、任务、作品、课程和教师评价。", fields: "event_id · source · time · consent · payload" },
          { icon: Settings2, title: "2. FeatureEvent 清洗特征", text: "去重、身份映射、单位统一、异常过滤和敏感字段最小化。", fields: "feature_code · value · quality · source_event_ids" },
          { icon: ClipboardCheck, title: "3. EvidenceEvent 成长证据", text: "依据规则与模型生成维度、方向、强度、质量和审核状态。", fields: "dimension · direction · strength · review_status" },
          { icon: Radar, title: "4. ProfileSnapshot 画像快照", text: "按当前 phase 聚合有效证据，计算六维得分、置信度、趋势和缺口。", fields: "scores · confidence · evidence_ids · model_version" },
        ].map((item) => <FlowDetail key={item.title} {...item} />)}
      </div>
      <Panel title="一条行动如何回流">
        <div className="event-timeline">
          {["学生确认任务", "创建飞书 Task", "到期反馈结果", "生成 RawEvent", "抽取候选证据", "审核高权重证据", "更新画像快照", "刷新推荐与教师待办"].map((item, index) => <div key={item}><span>{index + 1}</span><p>{item}</p></div>)}
        </div>
      </Panel>
    </div>
  );
}

function DataPipeline({ compact = false }) {
  const steps = [
    { icon: Database, label: "事件", sub: "RawEvent" },
    { icon: ClipboardCheck, label: "证据", sub: "Evidence" },
    { icon: Radar, label: "画像", sub: "Profile" },
    { icon: Network, label: "推荐", sub: "Match" },
    { icon: CheckSquare2, label: "行动", sub: "Task" },
  ];
  return (
    <section className={`data-pipeline ${compact ? "compact" : ""}`}>
      <div className="pipeline-title"><span>数据闭环</span><strong>每一步都可追溯、可审核、可回滚</strong></div>
      <div className="pipeline-steps">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return <div className="pipeline-step" key={step.label}><div><Icon size={17} /></div><span>{step.label}<small>{step.sub}</small></span>{index < steps.length - 1 && <ArrowRight className="pipeline-arrow" size={16} />}</div>;
        })}
      </div>
      <div className="pipeline-map"><Bot size={16} />Aily + Base + Task</div>
    </section>
  );
}

function PageHeading({ title, description, action }) {
  return <div className="page-heading"><div><h1>{title}</h1><p>{description}</p></div>{action && <div className="page-heading-action">{action}</div>}</div>;
}

function StudentSelector({ value, onChange }) {
  return (
    <label className="student-selector">
      <UserRound size={17} />
      <select value={value} onChange={(event) => onChange(event.target.value)} aria-label="选择学生">
        <option value="lin">林知夏 · 高一（3）班</option>
        <option value="zhou">周昊 · 高一（3）班</option>
      </select>
      <ChevronDown size={15} />
    </label>
  );
}

function Panel({ title, action, children, className = "" }) {
  return <section className={`panel ${className}`}><div className="panel-header"><h2>{title}</h2>{action}</div><div className="panel-body">{children}</div></section>;
}

function CompactMetric({ label, value, suffix }) {
  return <div className="compact-metric"><strong>{value}<small>{suffix}</small></strong><span>{label}</span></div>;
}

function MetricCard({ label, value, note, icon: Icon, tone }) {
  return <div className="metric-card"><div className={`metric-icon ${tone}`}><Icon size={19} /></div><div><span>{label}</span><strong>{value}</strong><small>{note}</small></div></div>;
}

function TextButton({ label, icon: Icon = ChevronRight }) {
  return <button className="text-button">{label}<Icon size={15} /></button>;
}

function ExplainItem({ icon: Icon, title, text }) {
  return <div className="explain-item"><div><Icon size={18} /></div><section><strong>{title}</strong><p>{text}</p></section></div>;
}

function EvidenceTable({ evidence }) {
  return <div className="data-table-wrap"><table className="data-table"><thead><tr><th>证据内容</th><th>来源类型</th><th>发生时间</th><th>证据权重</th><th>审核状态</th></tr></thead><tbody>{evidence.map((item) => <tr key={item.title}><td><strong>{item.title}</strong></td><td>{item.type}</td><td>{item.time}</td><td><span className={`weight-label ${item.weight === "高" ? "high" : "medium"}`}>{item.weight}</span></td><td><span className="reviewed"><CheckCircle2 size={14} />已确认</span></td></tr>)}</tbody></table></div>;
}

function TrendChart() {
  return (
    <div className="trend-chart">
      <svg viewBox="0 0 520 190" role="img" aria-label="近六周成长趋势图">
        {[30, 70, 110, 150].map((y) => <line key={y} x1="38" y1={y} x2="500" y2={y} className="chart-grid" />)}
        <polyline points="40,140 125,132 210,108 295,114 380,82 495,63" className="trend-line primary" />
        <polyline points="40,118 125,110 210,116 295,91 380,86 495,75" className="trend-line secondary" />
        {[40, 125, 210, 295, 380, 495].map((x, index) => <text key={x} x={x} y="177" className="chart-label" textAnchor="middle">第{index + 1}周</text>)}
      </svg>
      <div className="chart-legend"><span><i className="legend-dot primary" />行动力</span><span><i className="legend-dot secondary" />决策准备度</span></div>
    </div>
  );
}

function AreaChart() {
  return (
    <div className="area-chart">
      <svg viewBox="0 0 700 260" role="img" aria-label="成长闭环率趋势">
        {[40, 90, 140, 190, 240].map((y) => <line key={y} x1="42" y1={y} x2="680" y2={y} className="chart-grid" />)}
        <path d="M42 211 C110 198, 140 188, 190 180 S290 164, 340 142 S435 150, 490 112 S590 94, 680 68 L680 240 L42 240 Z" className="area-fill" />
        <path d="M42 211 C110 198, 140 188, 190 180 S290 164, 340 142 S435 150, 490 112 S590 94, 680 68" className="area-line" />
        {[42, 170, 298, 426, 554, 680].map((x, index) => <text key={x} x={x} y="258" className="chart-label" textAnchor="middle">{index * 2 + 1}周</text>)}
      </svg>
      <div className="chart-highlight"><strong>48.6%</strong><span>当前有效成长闭环率</span></div>
    </div>
  );
}

function HealthList() {
  const items = [
    { label: "数据质量", value: 96, note: "证据追溯与身份映射稳定", tone: "teal" },
    { label: "教师负荷", value: 82, note: "二班预警处理压力偏高", tone: "blue" },
    { label: "资源质量", value: 90, note: "7 条资源将在一周内到期", tone: "orange" },
    { label: "安全合规", value: 100, note: "无未处理严重隐私事件", tone: "green" },
  ];
  return <div className="health-list">{items.map((item) => <div key={item.label}><div className="health-copy"><strong>{item.label}</strong><span>{item.value} 分</span></div><div className="health-track"><span className={item.tone} style={{ width: `${item.value}%` }} /></div><p>{item.note}</p></div>)}</div>;
}

function FunnelBars() {
  const rows = [{ label: "完成激活", value: 86 }, { label: "开始方向探索", value: 73 }, { label: "确认行动", value: 61 }, { label: "完成反馈", value: 47 }];
  return <div className="funnel-bars">{rows.map((row) => <div key={row.label}><span>{row.label}</span><div><i style={{ width: `${row.value}%` }} /></div><strong>{row.value}%</strong></div>)}</div>;
}

function TeacherLoad() {
  return <div className="teacher-load"><div className="load-number"><strong>8.4</strong><span>分钟 / 生 / 月</span></div><p>AI 自动整理证据与面谈上下文后，教师记录时间的情景节省值。</p><div className="load-split"><span><i className="teal" />AI 自动整理 63%</span><span><i className="orange" />教师判断 37%</span></div></div>;
}

function CalibrationFlow() {
  const steps = ["初始参数", "推荐结果", "学生采纳", "完成反馈", "人工标注", "重新校准"];
  return <div className="calibration-flow">{steps.map((step, index) => <div key={step}><span>{index + 1}</span><strong>{step}</strong>{index < steps.length - 1 && <ArrowRight size={15} />}</div>)}</div>;
}

function VersionList() {
  return <div className="version-list"><div><span>画像模型</span><strong>profile-v0.8.2</strong><i className="running">运行中</i></div><div><span>证据映射</span><strong>mapping-v0.7.5</strong><i className="running">运行中</i></div><div><span>机会排序</span><strong>match-v0.6.3</strong><i className="testing">A/B 测试</i></div><div><span>预警规则</span><strong>alert-v0.5.9</strong><i className="review">待复审</i></div></div>;
}

function ArchitectureDiagram() {
  return <div className="architecture-diagram"><div className="arch-layer feishu"><strong>飞书协同层</strong><span>Aily · 消息卡片 · Task · Base · Approval</span></div><ArrowRight size={18} /><div className="arch-layer service"><strong>成长业务服务</strong><span>事件 · 证据 · 画像 · 匹配 · 预警</span></div><ArrowRight size={18} /><div className="arch-layer school"><strong>校内数据与人工服务</strong><span>学籍 · 课程 · 教师 · 心理与安全 SOP</span></div></div>;
}

function FlowDetail({ icon: Icon, title, text, fields }) {
  return <article className="flow-detail"><div><Icon size={20} /></div><h3>{title}</h3><p>{text}</p><code>{fields}</code></article>;
}

function FeishuSyncTracker({ events, open, onOpen, onClose }) {
  if (!open) {
    return (
      <button className="sync-tracker-trigger" onClick={onOpen}>
        <Workflow size={18} />
        <span><strong>飞书流转</strong><small>{events.length} 条操作已同步</small></span>
        <ChevronRight size={16} />
      </button>
    );
  }

  return (
    <aside className="sync-tracker" aria-label="飞书流转追踪器">
      <div className="sync-tracker-header">
        <div><Workflow size={19} /><span><strong>飞书流转追踪器</strong><small>模拟真实接入后的自动协同</small></span></div>
        <button className="icon-button" onClick={onClose} aria-label="关闭飞书流转追踪器"><X size={18} /></button>
      </div>
      <div className="sync-system-strip">
        <span><Bot size={14} />Aily</span>
        <span><ListTodo size={14} />Task</span>
        <span><Table2 size={14} />Base</span>
        <span><Users size={14} />协同待办</span>
        <span><BarChart3 size={14} />管理指标</span>
      </div>
      <div className="sync-event-list">
        {events.map((event, index) => (
          <article className="sync-event" key={event.id}>
            <div className="sync-event-index">{index + 1}</div>
            <div className="sync-event-content">
              <div className="sync-event-title"><strong>{event.title}</strong><span>{event.source} · {event.time}</span></div>
              <div className="sync-steps">
                {event.steps.map((step, stepIndex) => <span key={step}><CheckCircle2 size={13} />{step}{stepIndex < event.steps.length - 1 && <ArrowRight size={12} />}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="sync-tracker-footer"><Info size={15} /><p>Demo 当前使用本地模拟数据；接入海亮飞书租户后，这些步骤分别由开放 API、事件回调、工作流和权限系统真实执行。</p></div>
    </aside>
  );
}

export default App;
