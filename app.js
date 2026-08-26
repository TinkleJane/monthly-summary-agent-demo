"use strict";

/* ------------------------------------------------------------------ */
/* 内置脱敏演示数据（非真实调用，不包含任何真实个人/仓库信息）         */
/* ------------------------------------------------------------------ */
const DEMO = {
  "2026-06": {
    commits: 21, projects: 1, logDays: 22,
    done: 22, total: 22, avgScore: 3.27,
    dist: [2, 7, 8, 5, 0], // 5分/4分/3分/2分/1分
    note: "",
    tabs: {
      commits: {
        head: ["日期", "项目", "作者", "提交信息", "新增行", "删除行"],
        rows: [
          ["2026-06-01", "示例项目A", "作者A", "feat: 完成用户标签体系需求预研", 128, 12],
          ["2026-06-02", "示例项目A", "作者A", "docs: 输出技术选型文档", 86, 0],
          ["2026-06-09", "示例项目A", "作者A", "feat: 完成标签数据库设计", 210, 18],
        ],
      },
      logs: {
        head: ["日期", "项目", "完成事项", "沟通与求助", "未完成/阻塞", "明日计划", "耗时(h)"],
        rows: [
          ["2026-06-01", "示例项目A", "参与 Q3 需求评审会，梳理用户增长/订单/支付三大方向", "需求评审会", "部分需求待评估", "P0 技术预研", 8],
          ["2026-06-02", "示例项目A", "完成用户标签体系技术预研，调研 3 种方案", "与数据团队确认数据源", "无", "智能推荐预研", 8],
          ["2026-06-30", "示例项目A", "完成 6 月技术月报", "—", "无", "7 月迭代计划", 4],
        ],
      },
      tasks: {
        head: ["状态", "计划项", "完成日期", "来源"],
        rows: [
          ["完成", "Q3 需求池整理与优先级评估", "2026-06-01", "示例计划文件"],
          ["完成", "用户标签体系需求分析", "2026-06-02", "示例计划文件"],
          ["完成", "智能推荐系统架构设计", "2026-06-11", "示例计划文件"],
          ["完成", "6 月技术月报", "2026-06-30", "示例计划文件"],
        ],
      },
      scores: {
        head: ["计划项", "耗时(h)", "难度", "得分"],
        rows: [
          ["Q3 需求池整理与优先级评估", 8, "普通", 4],
          ["用户标签体系需求分析", 8, "普通", 4],
          ["智能推荐系统架构设计", 8, "复杂", 5],
          ["6 月技术月报", 4, "简单", 2],
        ],
      },
    },
  },

  "2026-07": {
    commits: 19, projects: 1, logDays: 23,
    done: 38, total: 38, avgScore: "—",
    dist: null,
    note: "评分待按「耗时×难度」新规则重算（已知问题）",
    tabs: {
      commits: {
        head: ["日期", "项目", "作者", "提交信息", "新增行", "删除行"],
        rows: [
          ["2026-07-01", "示例项目B", "作者A", "feat: 完成标签写入模块开发", 320, 40],
          ["2026-07-22", "示例项目B", "作者A", "feat: 完成拆单规则引擎开发", 480, 66],
        ],
      },
      logs: {
        head: ["日期", "项目", "完成事项", "沟通与求助", "未完成/阻塞", "明日计划", "耗时(h)"],
        rows: [
          ["2026-07-01", "示例项目B", "完成标签写入模块开发，编写 12 个单元测试", "站会", "无", "标签查询模块", null],
          ["2026-07-28", "示例项目B", "完成各模块部署与验收", "—", "无", "8 月计划", null],
        ],
      },
      tasks: {
        head: ["状态", "计划项", "完成日期", "来源"],
        rows: [
          ["完成", "标签写入模块开发", "2026-07-01", "示例计划文件"],
          ["完成", "协同过滤推荐算法实现", "2026-07-03", "示例计划文件"],
          ["完成", "测试环境部署", "待确认", "示例计划文件"],
        ],
      },
      scores: {
        head: ["计划项", "耗时(h)", "难度", "得分"],
        rows: [["—", "—", "—", "待重算"]],
      },
    },
  },

  "2026-08": {
    commits: 0, projects: 0, logDays: 23,
    done: 16, total: 20, avgScore: "—",
    dist: null,
    note: "仓库当月无提交，如实记录为 0，不虚构",
    tabs: {
      commits: {
        head: ["日期", "项目", "作者", "提交信息", "新增行", "删除行"],
        rows: [["本月无提交记录（数据源如实）"]],
      },
      logs: {
        head: ["日期", "项目", "完成事项", "沟通与求助", "未完成/阻塞", "明日计划", "耗时(h)"],
        rows: [
          ["2026-08-01", "示例项目C", "完成 JWT 刷新逻辑重构", "代码评审", "无", "Spring Boot 升级", null],
          ["2026-08-29", "示例项目C", "分库分表方案评审通过", "技术评审会", "待 DBA 复核", "迁移脚本", null],
        ],
      },
      tasks: {
        head: ["状态", "计划项", "完成日期", "来源"],
        rows: [
          ["完成", "用户中心 JWT token 刷新逻辑重构", "2026-08-01", "示例计划文件"],
          ["完成", "订单服务分库分表方案设计与评审", "2026-08-29", "示例计划文件"],
          ["未完成", "Sentinel 生产环境部署上线", "", "示例计划文件"],
        ],
      },
      scores: {
        head: ["计划项", "耗时(h)", "难度", "得分"],
        rows: [["—", "—", "—", "待重算"]],
      },
    },
  },
};

/* ------------------------------------------------------------------ */
/* DOM 引用                                                           */
/* ------------------------------------------------------------------ */
const monthPicker = document.getElementById("monthPicker");
const monthBtns = monthPicker.querySelectorAll(".month-btn");
const runBtn = document.getElementById("runBtn");
const consoleEl = document.getElementById("console");
const resultEl = document.getElementById("demoResult");
const kpisEl = document.getElementById("kpis");
const distEl = document.getElementById("dist");
const tabsEl = document.getElementById("tabs");
const tableEl = document.getElementById("demoTable");
const hourSlider = document.getElementById("hourSlider");
const hourVal = document.getElementById("hourVal");
const diffSelect = document.getElementById("diffSelect");
const calcFormula = document.getElementById("calcFormula");
const calcScore = document.getElementById("calcScore");

let currentMonth = "2026-06";
let running = false;

/* ------------------------------------------------------------------ */
/* 控制台日志                                                         */
/* ------------------------------------------------------------------ */
function logLine(text, cls) {
  const div = document.createElement("div");
  div.className = "line" + (cls ? " " + cls : "");
  div.textContent = text;
  consoleEl.appendChild(div);
  consoleEl.scrollTop = consoleEl.scrollHeight;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ------------------------------------------------------------------ */
/* 模拟生成                                                           */
/* ------------------------------------------------------------------ */
async function runDemo() {
  if (running) return;
  running = true;
  runBtn.disabled = true;
  consoleEl.innerHTML = "";
  resultEl.classList.add("hidden");

  const d = DEMO[currentMonth];
  const m = currentMonth;

  const steps = [
    ["采集", `扫描 git 仓库… 提取 ${d.commits} 条提交（按月份与作者过滤）`],
    ["采集", `读取工作日志：${m}.md，解析 ${d.logDays} 个工作日`],
    ["采集", `读取计划文件：共 ${d.total} 项任务，已完成 ${d.done} 项`],
    ["合并", "三源去重合并、补全遗漏；冲突以 Excel 录入值为准"],
    ["分类", "按软件开发阶段分类：需求 / 设计 / 开发 / 测试 / 上线"],
    ["评分", d.avgScore !== "—" ? `按「耗时 × 难度」计算得分，平均 ${d.avgScore} 分` : "耗时数据缺失，评分标「待确认」"],
    ["生成", "生成 4 个 Sheet：提交明细 / 日报记录 / 计划完成 / 月度汇总"],
    ["校验", "公式错误 0，KPI 与明细一致 ✓"],
    ["完成", `已交付 月度工作汇总-${m}.xlsx` + (d.note ? `（${d.note}）` : "")],
  ];

  for (const [tag, text] of steps) {
    logLine(`[${tag}] ${text}`, tag === "校验" || tag === "完成" ? "ok" : tag === "评分" && d.avgScore === "—" ? "warn" : "info");
    await sleep(tag === "校验" || tag === "完成" ? 650 : 520);
  }

  renderResult(d);
  resultEl.classList.remove("hidden");
  running = false;
  runBtn.disabled = false;
}

function renderResult(d) {
  const rate = d.total ? Math.round((d.done / d.total) * 100) + "%" : "—";
  const cards = [
    ["总提交数", d.commits],
    ["涉及项目", d.projects],
    ["日报天数", d.logDays],
    ["计划完成率", rate],
    ["平均得分", d.avgScore],
  ];
  kpisEl.innerHTML = cards
    .map(([k, v]) => `<div class="kpi"><b>${v}</b><span>${k}</span></div>`)
    .join("");

  distEl.innerHTML = "";
  if (d.dist) {
    const labels = ["5分", "4分", "3分", "2分", "1分"];
    const max = Math.max(...d.dist, 1);
    d.dist.forEach((n, i) => {
      const bar = document.createElement("div");
      bar.className = "bar";
      bar.innerHTML = `<i style="height:${Math.max(4, (n / max) * 100)}%"></i><span>${labels[i]} ${n}</span>`;
      distEl.appendChild(bar);
    });
  } else {
    distEl.innerHTML = `<p class="muted">得分分布：${d.note}</p>`;
  }

  showTab("commits", d);
}

function showTab(name, d) {
  d = d || DEMO[currentMonth];
  const tab = d.tabs[name];
  tabsEl.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  if (!tab) return;
  const single = tab.head.length === 1;
  const headHtml = single ? "" : `<tr>${tab.head.map((h) => `<th>${h}</th>`).join("")}</tr>`;
  const bodyHtml = tab.rows
    .map((r) => `<tr>${r.map((c) => `<td>${c == null ? "" : c}</td>`).join("")}</tr>`)
    .join("");
  tableEl.innerHTML = single
    ? `<tr><td>${tab.rows[0][0]}</td></tr>`
    : headHtml + bodyHtml;
}

/* ------------------------------------------------------------------ */
/* 评分计算器                                                         */
/* ------------------------------------------------------------------ */
function baseScore(h) {
  if (h >= 16) return 5;
  if (h >= 8) return 4;
  if (h >= 4) return 3;
  if (h >= 2) return 2;
  return 1;
}

const COEFF = { 简单: 0.6, 普通: 1.0, 复杂: 1.2 };

function updateCalc() {
  const h = parseFloat(hourSlider.value);
  const diff = diffSelect.value;
  const base = baseScore(h);
  const final = Math.max(1, Math.min(5, Math.round(base * COEFF[diff])));
  hourVal.textContent = h + " 小时";
  calcFormula.textContent = `基础分 ${base} × 难度系数 ${COEFF[diff]} = ${final}`;
  calcScore.textContent = final;
}

/* ------------------------------------------------------------------ */
/* 事件绑定                                                           */
/* ------------------------------------------------------------------ */
monthBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentMonth = btn.dataset.month;
    monthBtns.forEach((b) => b.classList.toggle("active", b === btn));
  });
});

runBtn.addEventListener("click", runDemo);

tabsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (btn) showTab(btn.dataset.tab);
});

hourSlider.addEventListener("input", updateCalc);
diffSelect.addEventListener("change", updateCalc);

updateCalc();
logLine("[就绪] 演示环境已加载：内置脱敏数据 · 未连接任何真实 API", "ok");
