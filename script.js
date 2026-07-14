const tools = {
  chatgpt: {
    name: "ChatGPT",
    role: "内容策略 / 脚本生成",
    title: "把产品卖点转成客户听得懂的内容结构",
    flow: ["拆卖点", "写钩子", "出脚本", "优化标题"],
  },
  deepseek: {
    name: "DeepSeek",
    role: "资料拆解 / 逻辑校准",
    title: "快速整理行业信息、客户问题和内容逻辑",
    flow: ["查痛点", "归纳问题", "搭框架", "校逻辑"],
  },
  codex: {
    name: "Codex",
    role: "网页作品集 / 交互呈现",
    title: "把内容能力做成可展示、可互动的作品集页面",
    flow: ["搭页面", "做动效", "写交互", "本地预览"],
  },
  jimeng: {
    name: "即梦",
    role: "视觉概念 / 场景生成",
    title: "辅助封面、视觉风格和视频场景参考",
    flow: ["找风格", "出画面", "做封面", "扩素材"],
  },
  nanobanana: {
    name: "Nanobanana",
    role: "图像处理 / 视觉辅助",
    title: "做素材变化、产品视觉和创意图像辅助",
    flow: ["改图", "补图", "统一风格", "提质感"],
  },
  xiaoyunque: {
    name: "小云雀",
    role: "内容润色 / 发布优化",
    title: "优化口播、标题、字幕和平台发布表达",
    flow: ["润色", "压缩", "改标题", "适配平台"],
  },
};

const productData = {
  hydraulic: {
    label: "抗磨液压油",
    topic: "设备温升 / 磨损 / 停机成本",
    hook: "油选错，停机成本会比油钱更贵。",
    script: ["车间问题开场", "展示设备状态", "解释选油逻辑", "引导留下工况"],
  },
  cutting: {
    label: "切削液",
    topic: "刀具寿命 / 工件表面 / 防锈稳定",
    hook: "切削液便宜了，刀具和工件可能更贵。",
    script: ["加工现场开场", "放大工件问题", "讲清选择标准", "私信材料和工艺"],
  },
  gear: {
    label: "工业齿轮油",
    topic: "重载 / 异响 / 齿面保护",
    hook: "齿轮箱出问题，损失的是整条线。",
    script: ["异常信号开场", "展示齿轮箱场景", "解释负载和粘度", "引导提供设备型号"],
  },
  management: {
    label: "油液管理服务",
    topic: "混用 / 标识 / 更换周期 / 异常预警",
    hook: "很多车间不是油买错，是管理没标准。",
    script: ["车间现状开场", "列出管理漏洞", "给出清单化方案", "引导预约诊断"],
  },
};

const platformData = {
  douyin: {
    label: "抖音 / 视频号",
    tag: "SHORT VIDEO",
    title: "真实现场 + 前3秒痛点",
    points: ["强字幕", "设备画面", "评论承接"],
  },
  wechat: {
    label: "公众号",
    tag: "BRAND ARTICLE",
    title: "问题 - 原因 - 方案",
    points: ["行业科普", "案例沉淀", "销售转发"],
  },
  xiaohongshu: {
    label: "小红书",
    tag: "LIGHT GUIDE",
    title: "清单化、避坑化表达",
    points: ["封面抓眼", "轻科普", "收藏转发"],
  },
  zhihu: {
    label: "知乎",
    tag: "DECISION Q&A",
    title: "回答采购前的问题",
    points: ["搜索承接", "逻辑判断", "专业信任"],
  },
};

const goals = {
  lead: { label: "获客咨询", score: 94 },
  trust: { label: "建立信任", score: 91 },
  education: { label: "降低理解成本", score: 89 },
  case: { label: "案例转化", score: 93 },
};

const copyCases = {
  cost: {
    platform: "抖音 / 视频号",
    goal: "精准询盘",
    title: "液压油便宜了，设备为什么更容易出问题？",
    hook: "同样是换液压油，为什么有的工厂越换越容易停机？",
    copy: "液压油不是只看价格，真正影响成本的是温升、磨损、换油周期和停机时间。",
    shot: "设备运行特写 → 油液状态 → 温升/磨损字幕 → 技术人员检测。",
    cta: "评论区留下设备类型和当前问题，先判断是否需要调整油品。",
  },
  cutting: {
    platform: "小红书 / 知乎",
    goal: "采购避坑",
    title: "切削液不是越便宜越省钱，采购前先看这4点",
    hook: "切削液省下来的钱，可能会从刀具、工件和停机里花回去。",
    copy: "采购要看加工材料、防锈表现、泡沫稳定、气味和后期维护，而不是只比单价。",
    shot: "加工现场 → 工件表面对比 → 泡沫/液体状态 → 采购清单字幕。",
    cta: "私信加工材料和现在遇到的问题，先做一版选择建议。",
  },
  trust: {
    platform: "公众号 / 视频号",
    goal: "专业信任",
    title: "车间油液管理混乱，成本会从这些地方流失",
    hook: "很多工厂不是油买错了，而是从存放、标识到更换都没有标准。",
    copy: "油液管理要先统一清单、设备工况、换油周期和异常记录，才能减少混用和误判。",
    shot: "油品存放区 → 标识细节 → 设备清单 → 异常记录表 → 管理建议。",
    cta: "整理现有油品和设备清单，可以先做一次基础诊断。",
  },
};

function setList(element, items, tag = "span") {
  element.innerHTML = "";
  items.forEach((item) => {
    const node = document.createElement(tag);
    node.textContent = item;
    element.appendChild(node);
  });
}

function renderTool(key) {
  const item = tools[key];
  document.querySelector("#toolRole").textContent = item.role;
  document.querySelector("#toolName").textContent = item.name;
  document.querySelector("#toolTitle").textContent = item.title;
  setList(document.querySelector("#toolFlow"), item.flow);
}

document.querySelectorAll(".tool-btn").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tool-btn").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderTool(button.dataset.tool);
  });
});

function generatePlan() {
  const product = productData[document.querySelector("#productSelect").value];
  const platform = platformData[document.querySelector("#platformSelect").value];
  const goal = goals[document.querySelector("#goalSelect").value];
  document.querySelector("#scoreBadge").textContent = `MATCH ${goal.score}%`;
  document.querySelector("#outputTitle").textContent = `${product.label} × ${platform.label} × ${goal.label}`;
  document.querySelector("#hookOutput").textContent = product.hook;
  document.querySelector("#topicOutput").textContent = product.topic;
  setList(document.querySelector("#scriptOutput"), product.script, "li");
}

["#productSelect", "#platformSelect", "#goalSelect"].forEach((selector) => {
  document.querySelector(selector).addEventListener("change", generatePlan);
});

function renderStrategy(key) {
  const item = platformData[key];
  document.querySelector("#strategyTag").textContent = item.tag;
  document.querySelector("#strategyTitle").textContent = item.title;
  const list = document.querySelector("#strategyList");
  list.innerHTML = "";
  item.points.forEach((point) => {
    const p = document.createElement("p");
    p.textContent = point;
    list.appendChild(p);
  });
}

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderStrategy(button.dataset.tab);
  });
});

function renderCopyCase(key) {
  const item = copyCases[key];
  document.querySelector("#casePlatform").textContent = item.platform;
  document.querySelector("#caseGoal").textContent = item.goal;
  document.querySelector("#caseTitle").textContent = item.title;
  document.querySelector("#caseHook").textContent = item.hook;
  document.querySelector("#caseCopy").textContent = item.copy;
  document.querySelector("#caseShot").textContent = item.shot;
  document.querySelector("#caseCta").textContent = item.cta;
}

document.querySelectorAll(".case-tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".case-tab").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderCopyCase(button.dataset.case);
  });
});

function formatStat(value, node) {
  if (node.dataset.mode === "wan") return `${(value / 10000).toFixed(1)}万+`;
  return `${node.dataset.prefix || ""}${value}${node.dataset.suffix || ""}`;
}

function animateStat(node) {
  if (node.dataset.done) return;
  node.dataset.done = "true";
  const target = Number(node.dataset.count);
  const start = performance.now();
  const duration = 1100;
  function tick(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    node.textContent = formatStat(Math.round(target * eased), node);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    entry.target.querySelectorAll("[data-count]").forEach(animateStat);
    observer.unobserve(entry.target);
  });
}, { threshold: .18 });

document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));

window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.querySelector(".progress i").style.width = `${(scrollY / max) * 100}%`;
}, { passive: true });

renderTool("chatgpt");
generatePlan();
renderStrategy("douyin");
renderCopyCase("cost");
