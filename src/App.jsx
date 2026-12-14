import { Children, cloneElement, useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BarChart3,
  Braces,
  Check,
  ChevronDown,
  Circle,
  FileText,
  FunctionSquare,
  LayoutDashboard,
  List,
  Maximize2,
  Minus,
  MessageSquare,
  Network,
  Play,
  RadioTower,
  RefreshCw,
  Search,
  Square,
  TerminalSquare,
  X,
} from "lucide-react";
import analysisLight from "../assets/analysis-light.png";
import agentAnalysisVideo from "../assets/代理分析.mp4";
import analysisDemoVideo from "../assets/分析页.mp4";
import collectLight from "../assets/collect-light.png";
import collectShortcutVideo from "../assets/快捷采集.mp4";
import editorLight from "../assets/editor-light.gif";
import comLight from "../assets/com-light.png";
import chartDetailsVideo from "../assets/数据详情.mp4";
import icon from "../assets/icon.png";
import logLight from "../assets/log-light.png";
import modelLight from "../assets/model-light.png";
import regressionLight from "../assets/regression-light.gif";
import gpuiComponent from "../assets/gpui-component.svg";
import rustLogo from "../assets/rust.svg";
import Header, { Arrow, ContactLink } from "./components/Header";
import { detailPages } from "./detailPages";

const features = [
  {
    icon: RadioTower,
    number: "01",
    title: "多源设备采集",
    text: "通过串口连接 GT100、通过 TCP/IP 连接 DL-EN1，实时查看温度与位移，并按定时、范围停留或 IO 触发记录 CSV。",
    tags: ["GT100", "DL-EN1", "CSV"],
  },
  {
    icon: Braces,
    number: "02",
    title: "公式脚本与批量处理",
    text: "用 MATLAB 风格脚本筛选、计算和变换数据。调试好脚本后，可对多个 CSV 应用同一套处理步骤，并批量导出结果。",
    tags: ["MATLAB 风格", "条件与循环", "批量导出"],
  },
  {
    icon: Network,
    number: "03",
    title: "误差建模流水线",
    text: "从聚类、相关性分析和测点筛选，到线性回归、Ridge 与 Lasso。支持自动搜索正则化强度、独立验证和模型结果导出。",
    tags: ["Ridge / Lasso", "网格搜索", "独立验证集"],
  },
  {
    icon: BarChart3,
    number: "04",
    title: "交互式实时图表",
    text: "自研 Canvas 图表支持缩放、平移、图例控制、平滑、网格与绝对/相对值切换；界面 120fps 刷新。",
    tags: ["Canvas", "缩放/平移", "相对值"],
  },
  {
    icon: MessageSquare,
    number: "05",
    title: "内置 AI Agent",
    text: "在 TES 中用自然语言发起任务，让 Agent 协助分析原始数据、编辑处理脚本和比较建模结果。外部 Agent 和自动化脚本也可通过 tesctl 调用 TES。",
    tags: ["对话操作", "脚本编辑", "模型对比"],
  },
  {
    icon: LayoutDashboard,
    number: "06",
    title: "跨平台桌面体验",
    text: "在 Windows、macOS 和 Linux 上使用相同的工作台，可按实验环境切换主题、调整界面缩放，并用快捷键完成常用操作。",
    tags: ["Windows / macOS / Linux", "主题/缩放", "快捷键"],
  },
];

const showcaseData = {
  collect: {
    label: "数据采集",
    title: "从设备接入到 CSV 记录，实时看见变化。",
    text: "GT100 温度与 DL-EN1 位移在同一工作区实时刷新。定时采集、范围停留与 IO 触发覆盖不同实验节奏，开始记录后自动抑制系统休眠，并将结果持续写入 CSV。",
    screenshot: collectLight,
    color: "lime",
    facts: [
      ["GT100 + DL-EN1", "设备接入"],
      ["3 种", "采样模式"],
    ],
    badge: "LIVE · GT100 + DL-EN1",
  },
  analysis: {
    label: "数据分析",
    title: "一份处理脚本，复用到多份 CSV。",
    text: "用 MATLAB 风格脚本筛选、计算和转换数据，再用 plot 在独立图窗查看结果。可将同一份脚本批量应用到多个 CSV，并将处理结果导出到指定目录。",
    screenshot: analysisLight,
    color: "blue",
    facts: [
      ["批量处理", "多文件执行与导出"],
      ["MATLAB 风格", "公式语法"],
    ],
    badge: "FORMULA · READY",
  },
  model: {
    label: "误差建模",
    title: "从测点关系到可验证的误差模型。",
    text: "从多文件导入、聚类、相关性分析和 GA 测点筛选，到多元线性回归、Ridge 与 Lasso。可通过网格搜索自动选择正则化强度，用独立数据验证模型，并导出模型参数及拟合、验证指标。",
    screenshot: modelLight,
    color: "violet",
    facts: [
      ["Ridge / Lasso", "正则化回归"],
      ["网格搜索", "自动选择正则化强度"],
    ],
    badge: "MODEL · OPTIMIZED",
  },
  com: {
    label: "串口调试",
    title: "让每一帧 raw byte 都可见。",
    text: "HEX / ASCII 即时切换、8N1 串口参数、接收区节流、可折叠输出与发送历史，为设备联调保留足够的低层可见性。",
    screenshot: comLight,
    color: "orange",
    facts: [
      ["HEX ↔ ASCII", "收发模式"],
      ["8N1", "串口帧格式"],
    ],
    badge: "SERIAL · COM2",
  },
  log: {
    label: "日志查看",
    title: "让每条异常都带着上下文。",
    text: "实时日志与历史日志统一浏览：当前日志每 500ms 增量刷新，历史文件按需加载；DEBUG/INFO/WARN/ERROR 四级筛选、暂停滚动和虚拟列表让定位更快。",
    screenshot: logLight,
    color: "red",
    facts: [
      ["500 ms", "增量刷新"],
      ["4 级", "日志筛选"],
    ],
    badge: "LOG · LIVE",
  },
};

const pageLabels = {
  collect: "数据采集",
  analysis: "数据分析",
  model: "误差建模",
  com: "串口调试",
  log: "日志查看",
};

const activityIcons = [RadioTower, FunctionSquare, Network, TerminalSquare, List];
const pageEntries = Object.entries(pageLabels);
const slowImages =
  import.meta.env.DEV &&
  new URLSearchParams(window.location.search).has("slowImages");

function MiniList({ children }) {
  return (
    <div className="mini-list">
      {Children.map(children, (child) =>
        cloneElement(child, {}, <><Check aria-hidden="true" />{child.props.children}</>),
      )}
    </div>
  );
}

function FlowArrow() {
  return <ArrowRight aria-hidden="true" />;
}

function WindowChrome({ page, onSelect }) {
  return (
    <>
      <div className="window-bar">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <b>TES · {pageLabels[page]}</b>
        <span className="window-actions" aria-hidden="true">
          <Minus /><Square /><X />
        </span>
      </div>
      <div className="demo-shell">
        <aside className="demo-activity">
          {pageEntries.map(([key, label], index) => {
            const ActivityIcon = activityIcons[index];
            return (
            <button
              key={key}
              className={page === key ? "active" : ""}
              onClick={() => onSelect(key)}
              title={`${label} Alt+${index + 1}`}
            >
              <span><ActivityIcon aria-hidden="true" /></span>
              <small>Alt+{index + 1}</small>
            </button>
            );
          })}
        </aside>
        <div className="demo-sidebar">
          <div className="demo-sidebar-title">
            {pageLabels[page]} <ChevronDown aria-hidden="true" />
          </div>
          {page === "collect" && (
            <>
              <div className="demo-setting open">
                <b>温度采集</b>
                <span>GT100</span>
                <span className="input-line">
                  COM3 <i><Circle aria-hidden="true" /></i>
                </span>
                <span className="demo-btn">连接设备</span>
              </div>
              <div className="demo-setting open">
                <b>位移采集</b>
                <span>DL-EN1</span>
                <span className="input-line">
                  192.168.1.88 <i><Check aria-hidden="true" /></i>
                </span>
                <span className="demo-btn">开始采集</span>
              </div>
              <div className="demo-setting">
                <b>采集设置</b>
                <span>定时采集　　2 秒</span>
              </div>
            </>
          )}
          {page === "analysis" && (
            <>
              <div className="demo-setting open">
                <b>数据浏览</b>
                <span><Search aria-hidden="true" /> 2026-08-24</span>
                <span className="file-line"><FileText aria-hidden="true" /> experiment_0824.csv</span>
                <span className="file-line"><FileText aria-hidden="true" /> baseline.csv</span>
              </div>
              <div className="demo-setting">
                <b>公式帮助</b>
                <span>聚合统计 <ChevronDown aria-hidden="true" /></span>
              </div>
            </>
          )}
          {page === "model" && (
            <>
              <div className="demo-setting open">
                <b>数据导入</b>
                <span className="file-line"><Check aria-hidden="true" /> experiment_0824.csv</span>
                <span className="file-line"><Check aria-hidden="true" /> baseline.csv</span>
                <span className="green-text">处理完成 · 1,248 行</span>
              </div>
              <div className="demo-setting open">
                <b>回归建模</b>
                <span>温度列　T1,T2,T3…</span>
                <span className="demo-btn">线性回归</span>
              </div>
            </>
          )}
          {page === "com" && (
            <>
              <div className="demo-setting open">
                <b>串口设置</b>
                <span>端口号　COM3</span>
                <span>115200 · 8N1</span>
                <span className="demo-btn orange">关闭串口</span>
              </div>
              <div className="demo-setting open">
                <b>接收设置</b>
                <span><Circle aria-hidden="true" fill="currentColor" /> HEX　<Circle aria-hidden="true" /> ASCII</span>
                <span>延迟　100 ms</span>
              </div>
            </>
          )}
          {page === "log" && (
            <>
              <div className="demo-setting open">
                <b>
                  日志来源 <small>6</small>
                </b>
                <span className="file-line selected"><FileText aria-hidden="true" /> 当前日志</span>
                <span className="file-line"><FileText aria-hidden="true" /> tes-2026-08-23.log</span>
                <span className="file-line"><FileText aria-hidden="true" /> tes-2026-08-22.log</span>
              </div>
            </>
          )}
        </div>
        <div className="demo-content">
          <DemoContent page={page} />
        </div>
      </div>
      <div className="demo-status">
        <span>
          <i className="status-dot live" /> 温度 已连接　{" "}
          <i className="status-dot" /> 位移 未连接
        </span>
        <span className="recording">
          <i /> REC 00:12:48 · 定时采集 · 382 采样点
        </span>
        <span>暗色主题　v0.6.0　125%</span>
      </div>
    </>
  );
}

function Chart({ variant = "line" }) {
  return (
    <div className={`fake-chart ${variant}`}>
      <div className="chart-grid" />
      <svg viewBox="0 0 600 180" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 142 C42 140 50 105 87 118 S125 143 158 95 S210 86 248 104 S300 74 332 82 S370 112 401 64 S450 85 488 52 S530 56 600 29" />
        <path
          className="chart-line-two"
          d="M0 120 C50 121 58 96 95 101 S150 80 190 111 S240 118 280 88 S322 105 362 92 S420 98 455 75 S530 93 600 68"
        />
      </svg>
      <span className="chart-axis y">100</span>
      <span className="chart-axis x">采样时间 <ArrowRight aria-hidden="true" /></span>
      <div className="chart-legend">
        <i /> T1　 <i /> T2　 Error
      </div>
    </div>
  );
}

function DemoContent({ page }) {
  if (page === "collect")
    return (
      <>
        <div className="demo-toolbar">
          <b>实时数据</b>
          <span><Activity aria-hidden="true" /> 120 ms　　<BarChart3 aria-hidden="true" /> Sparkline　　<Circle aria-hidden="true" /> Plotting</span>
        </div>
        <div className="sensor-grid">
          {["T1", "T2", "T3", "T4", "T5", "T6"].map((name, index) => (
            <div className="sensor" key={name}>
              <span>{name}</span>
              <strong>{(24.38 + index * 0.42).toFixed(2)}</strong>
              <small>°C <Activity aria-hidden="true" /></small>
            </div>
          ))}
        </div>
        <Chart />
      </>
    );
  if (page === "analysis")
    return (
      <>
        <div className="demo-tabs">
          <b>数据表格</b>
          <span>Chart1　×</span>
          <span>Chart2　×</span>
        </div>
        <div className="table-preview">
          {[
            "#　 Time　　　　　 T1　　 T2　　 T3　　 Error",
            "01　 09:42:01.220　 24.38　 24.61　 24.52　 0.023",
            "02　 09:42:01.340　 24.40　 24.63　 24.54　 0.021",
            "03　 09:42:01.460　 24.41　 24.66　 24.57　 0.018",
            "04　 09:42:01.580　 24.43　 24.68　 24.59　 0.017",
          ].map((row, index) => (
            <span className={index === 0 ? "thead" : ""} key={row}>
              {row}
            </span>
          ))}
        </div>
        <div className="formula-bar">
          <span><FunctionSquare aria-hidden="true" /></span>
          <code>plot(data(:,["T1","T3"])); avg = mean(data(:,1))</code>
          <button aria-label="执行"><Play aria-hidden="true" /></button>
        </div>
      </>
    );
  if (page === "model")
    return (
      <>
        <div className="demo-toolbar">
          <b>聚类结果</b>
          <span>数据源　experiment_0824.csv <ChevronDown aria-hidden="true" /></span>
        </div>
        <Chart variant="model" />
        <div className="model-summary">
          <span>
            <b>模糊聚类</b>　结果示例
          </span>
          <span>
            CV RMSE　<strong>实时评估</strong>
          </span>
          <span>
            R²　<strong>实时评估</strong>
          </span>
        </div>
      </>
    );
  if (page === "com")
    return (
      <>
        <div className="demo-toolbar">
          <b>串口消息</b>
          <span>自动滚动 <Circle aria-hidden="true" fill="currentColor" /> <ArrowUp aria-hidden="true" /> <ArrowDown aria-hidden="true" /></span>
        </div>
        <div className="terminal-lines">
          <span>
            <i>12/45</i>　15:40:19.252　 <b>FF AA 01 03 00 00 00 02 C4 1B</b>
          </span>
          <span>
            <i>13/45</i>　15:40:19.258　 <b>FF AA 01 03 00 00 00 02 C4 1C</b>
          </span>
          <span>
            <i>14/45</i>　15:40:19.264　 <b>FF AA 01 03 00 00 00 02 C4 1D</b>
          </span>
          <span>
            <i>15/45</i>　15:40:19.270　 <b>FF AA 01 03 00 00 00 02 C4 1E</b>
          </span>
        </div>
        <div className="send-line">
          <span>HEX 字节 (如: FF AA 01)</span>
          <button>发送 <ArrowRight aria-hidden="true" /></button>
        </div>
      </>
    );
  return (
    <>
      <div className="demo-toolbar">
        <b>当前日志</b>
        <span>
          DEBUG　 INFO　 WARN　 <b className="error">ERROR</b>　 <RefreshCw aria-hidden="true" />
        </span>
      </div>
      <div className="log-lines">
        <span>
          <i>15:40:19.252</i> <b>INFO</b> tes::collect　采样点已写入
        </span>
        <span>
          <i>15:40:19.258</i> <b>WARN</b> tes::dlen1　TCP response delayed
        </span>
        <span>
          <i>15:40:19.264</i> <b>INFO</b> tes::record　recording snapshot saved
        </span>
        <span>
          <i>15:40:19.270</i> <b className="error">ERROR</b> tes::ipc　client
          disconnected
        </span>
      </div>
    </>
  );
}

function ScreenshotFrame({ src, alt, onOpen }) {
  const [loadedSrc, setLoadedSrc] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let timer;
    const image = new Image();

    image.onload = () => {
      timer = window.setTimeout(() => {
        if (!cancelled) setLoadedSrc(src);
      }, slowImages ? 1200 : 0);
    };
    image.onerror = () => {
      if (!cancelled) setLoadedSrc(src);
    };
    image.src = src;

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [src]);

  const loaded = loadedSrc === src;

  return (
    <button
      type="button"
      className={`screenshot-frame ${loaded ? "loaded" : ""}`}
      onClick={onOpen}
      aria-label={`点击放大查看：${alt}`}
    >
      {!loaded && <span className="screenshot-skeleton" aria-hidden="true" />}
      <img src={src} alt={alt} />
      <span className="screenshot-zoom-hint" aria-hidden="true">
        <Maximize2 aria-hidden="true" /> 点击放大
      </span>
    </button>
  );
}

function ProductExplorer() {
  const [page, setPage] = useState("collect");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const lightboxCloseRef = useRef(null);
  const data = showcaseData[page];
  const screenshot = data.screenshot;

  useEffect(() => {
    if (!lightboxOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lightboxCloseRef.current?.focus();

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [lightboxOpen]);

  return (
    <>
      <section className="product-section shell" id="product">
      <div className="section-intro product-intro">
        <div>
          <div className="kicker">LIVE PRODUCT TOUR</div>
          <h2>
            不是一张截图。
            <br />
            <em>是一套完整工作台。</em>
          </h2>
        </div>
        <p>
          从设备接入到模型评估，TES
          把采集、分析、建模与调试放在同一个上下文里。点击左侧页面，看看每个工作区如何衔接。
        </p>
      </div>
      <div className="product-explorer">
        <div className="product-tabs">
          {pageEntries.map(([key, label], index) => (
            <button
              className={page === key ? "active" : ""}
              onClick={() => setPage(key)}
              key={key}
              aria-pressed={page === key}
            >
              <span>0{index + 1}</span>
              {label}
            </button>
          ))}
        </div>
        <div className="product-copy">
          <span className={`accent-label ${data.color}`}>{data.label}</span>
          <h3>{data.title}</h3>
          <p>{data.text}</p>
          <div className="product-facts">
            {data.facts.map(([value, label]) => (
              <span key={label}>
                <b>{value}</b>
                <small>{label}</small>
              </span>
            ))}
          </div>
          {detailPages[page] && (
            <a className="product-detail-link" href={`./${page}/`}>
              查看{detailPages[page].title}功能 <ArrowRight aria-hidden="true" />
            </a>
          )}
        </div>
        <div className="product-image-wrap">
          <div className="image-meta">
            <span>2560 × 1600</span>
          </div>
          <ScreenshotFrame
            src={screenshot}
            alt={`TES ${data.label}界面`}
            onOpen={() => setLightboxOpen(true)}
          />
          <div className={`image-badge ${data.color}`}>
            <i /> {data.badge}
          </div>
        </div>
      </div>
      </section>
      {lightboxOpen && (
        <div
          className="screenshot-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${data.label}截图预览`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLightboxOpen(false);
          }}
        >
          <div className="screenshot-lightbox-panel">
            <div className="screenshot-lightbox-bar">
              <span>{data.label}</span>
              <button
                type="button"
                ref={lightboxCloseRef}
                onClick={() => setLightboxOpen(false)}
                aria-label="关闭全屏截图预览"
              >
                关闭 <kbd>ESC</kbd>
              </button>
            </div>
            <div className="screenshot-lightbox-stage">
              <img src={screenshot} alt={`${data.label} TES 全屏截图`} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero shell">
          <a className="pill" href="#product">
            <span /> 为机床热误差实验而生 <Arrow />
          </a>
          <h1>
            让实验数据
            <br />
            <em>真正产生洞见</em>
          </h1>
          <p className="hero-copy">
            TES（Thermal Error System）是面向温度与位移测量的热误差实验工作台，覆盖数据采集、处理、可视化和误差建模。内置 AI Agent，几乎所有实验操作都可通过自然语言对话完成。
          </p>
          <div className="tech-highlight hero-tech">
            <div className="tech-logos" aria-label="Rust 与 gpui-component">
              <img className="tech-logo rust-logo" src={rustLogo} alt="Rust" />
              <span className="tech-plus" aria-hidden="true">+</span>
              <img
                className="tech-logo gpui-logo"
                src={gpuiComponent}
                alt="gpui-component"
              />
            </div>
            <div className="tech-highlight-copy">
              <span className="tech-label">
                RUST +{" "}
                <a href="https://gpui-kit.com" target="_blank" rel="noreferrer">
                  GPUI Kit <ArrowUpRight aria-hidden="true" />
                </a>
              </span>
              <h3>系统级可靠性，桌面级流畅度。</h3>
              <p>
                Rust 负责内存安全与并发，GPUI 驱动高密度数据界面。
              </p>
            </div>
            <div className="tech-metrics">
              <span>
                <b>0 GC</b>
                <small>可预测内存</small>
              </span>
              <span>
                <b>GPU</b>
                <small>原生桌面渲染</small>
              </span>
              <span>
                <b>AI Agent</b>
                <small>自然语言操控</small>
              </span>
            </div>
          </div>
          <div className="hero-actions">
            <a className="button primary" href="#product">
              探索 TES <ArrowRight aria-hidden="true" />
            </a>
            <a className="button ghost" href="#features">
              查看能力地图
            </a>
          </div>
          <ul className="stats">
            <li>
              <strong>5 个</strong>
              <span>端到端工作页面</span>
            </li>
            <li>
              <strong>120 FPS</strong>
              <span>界面刷新</span>
            </li>
            <li>
              <strong>内置 AI Agent</strong>
              <span>从数据处理到模型对比</span>
            </li>
            <li>
              <strong>跨平台</strong>
              <span>Windows · macOS · Linux</span>
            </li>
          </ul>
          <div className="hero-window">
            <img
              className="hero-screenshot"
              src={collectLight}
              alt="TES 数据采集页：GT100 温度与 DL-EN1 位移监控界面"
            />
            <div className="window-glow" />
          </div>
        </section>
        <ProductExplorer />
        <section className="section shell" id="features">
          <div className="kicker">CAPABILITY MAP</div>
          <div className="section-title">
            <h2>
              复杂实验真正需要的能力，
              <br />
              都在这里。
            </h2>
            <p>
              从接入设备、处理 CSV 到验证误差模型，都能在 TES 中完成。内置 AI Agent 可按实验目标调用工作台里的工具。
            </p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => {
              const FeatureIcon = feature.icon;
              return <article className="feature-card" key={feature.title}>
                <div className="feature-top">
                  <span className="feature-icon"><FeatureIcon aria-hidden="true" /></span>
                  <span className="feature-number">{feature.number}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
                <ul>
                  {feature.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </article>;
            })}
          </div>
        </section>
        <section className="section workflow" id="workflow">
          <div className="shell">
            <div className="kicker">FROM SIGNAL TO INSIGHT</div>
            <div className="section-title">
              <h2>
                一个工作台，
                <br />
                贯穿实验始终。
              </h2>
              <p>
                采集不是终点。TES
                让原始信号、公式、图表和误差模型保持在同一个上下文里。
              </p>
            </div>
          </div>
          <div className="showcase-list">
            <article className="showcase shell">
              <div className="showcase-copy">
                <span className="showcase-no">01 / 06</span>
                <p className="showcase-label">采集 <FlowArrow /> 分析</p>
                <h3>
                  先把数据采对，
                  <br />
                  再把问题问清。
                </h3>
                <p>
                  录制规则、实时曲线和数据表格共享同一份状态。停止记录后，CSV
                  可直接进入分析工作台，减少中间搬运；目录监听、拖放和导出也保持在同一条数据流里。
                </p>
                <MiniList>
                  <span>三种采样模式：定时 / 范围 / IO</span>
                  <span>录制自动防止系统休眠</span>
                  <span>可开启温度数值背景色，一眼找出温度较高的传感器通道</span>
                  <span>快捷键与状态反馈，快速开始采集</span>
                  <span>sparkline 迷你趋势图，实时掌握变化</span>
                  <span>查看数据摘要，将采集数据直接导入分析页</span>
                </MiniList>
              </div>
              <figure>
                <video
                  src={collectShortcutVideo}
                  aria-label="TES 快捷采集演示"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                />
              </figure>
            </article>
            <article className="showcase shell">
              <div className="showcase-copy">
                <span className="showcase-no">02 / 06</span>
                <p className="showcase-label">原始数据 <FlowArrow /> 建模数据</p>
                <h3>
                  公式即数据流，
                  <br />
                  图表即反馈。
                </h3>
                <p>
                  用 <code>data(行, 列)</code> 选择和修改数据，通过 <code>plot</code> 在独立图窗查看曲线。调试好处理脚本后，可以将它批量应用到多个 CSV，并把结果批量导出到指定目录。
                </p>
                <MiniList>
                  <span>MATLAB 风格索引、矩阵运算与逻辑筛选</span>
                  <span>按关键字或执行结果查找历史，复用运行过的代码</span>
                  <span>将常用处理脚本保存为片段，按分类和标签管理</span>
                  <span>20 步撤销栈，随时回到原始数据</span>
                </MiniList>
              </div>
              <figure className="reverse-accent">
                <video
                  src={analysisDemoVideo}
                  aria-label="TES 数据分析页演示"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                />
              </figure>
            </article>
            <article className="showcase shell">
              <div className="showcase-copy">
                <span className="showcase-no">03 / 06</span>
                <p className="showcase-label">编辑 <FlowArrow /> 执行</p>
                <h3>
                  公式随手写，
                  <br />
                  思路不被打断。
                </h3>
                <p>
                  内置编辑器支持 MATLAB 风格的多行脚本，可用 <code>if</code> 分支和 <code>for</code>、<code>while</code> 循环编排处理步骤。支持矩阵与逐元素运算、逻辑索引、切片赋值和线性方程组求解，部分内置函数还可一次返回多个结果。
                </p>
                <MiniList>
                  <span>内置聚合统计、差分、归一化和移动平滑函数</span>
                  <span>智能补全变量、函数与列名，并提供语义高亮</span>
                  <span>实时诊断输入错误，标记对应位置</span>
                </MiniList>
              </div>
              <figure>
                <img
                  src={editorLight}
                  alt="TES 公式编辑器的多行输入、自动补全、语义高亮与实时诊断演示"
                />
              </figure>
            </article>
            <article className="showcase shell">
              <div className="showcase-copy">
                <span className="showcase-no">04 / 06</span>
                <p className="showcase-label">探索 <FlowArrow /> 可视化</p>
                <h3>
                  让每一条曲线，
                  <br />
                  都能被读懂。
                </h3>
                <p>
                  相对值、平滑、缩放与图例控制，让复杂信号快速呈现出趋势和差异。
                  自动降采样与交互式图例帮助你在长序列中聚焦关键变化。
                </p>
                <MiniList>
                  <span>切换相对值对齐趋势，平滑处理减少噪声</span>
                  <span>触控板缩放和平移，点击图例显示或隐藏曲线</span>
                  <span>自动降采样，流畅浏览长序列</span>
                  <span>标注关键数据点，将图表导出为图片</span>
                </MiniList>
              </div>
              <figure>
                <video
                  src={chartDetailsVideo}
                  aria-label="TES 图表数据详情演示"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                />
              </figure>
            </article>
            <article className="showcase shell">
              <div className="showcase-copy">
                <span className="showcase-no">05 / 06</span>
                <p className="showcase-label">聚类 <FlowArrow /> 回归 <FlowArrow /> 验证</p>
                <h3>
                  先找到关系，
                  <br />
                  再建立模型。
                </h3>
                <p>
                  用 FCM/KMeans 聚类和 Pearson、Spearman、灰色关联分析筛选测点，再选择多元线性回归、Ridge 或 Lasso 拟合模型。对 Ridge 和 Lasso，可通过网格搜索自动选择正则化强度 λ。
                </p>
                <MiniList>
                  <span>FCM / KMeans 按通道行为识别测点组</span>
                  <span>Pearson / Spearman / 灰色关联筛选相关特征</span>
                  <span>在独立验证数据集上查看预测值、实际值、残差与误差指标</span>
                  <span>手动微调模型参数，并立即用验证数据重新检验</span>
                  <span>导出模型参数及拟合、验证指标</span>
                </MiniList>
              </div>
              <figure className="reverse-accent">
                <img
                  src={regressionLight}
                  alt="TES 误差建模页的聚类、线性回归、验证集评估与模型参数微调演示"
                />
              </figure>
            </article>
            <article className="showcase shell">
              <div className="showcase-copy">
                <span className="showcase-no">06 / 06</span>
                <p className="showcase-label">内置 AI Agent</p>
                <h3>
                  说出实验目标，
                  <br />
                  让 AI Agent 协助操作。
                </h3>
                <p>
                  在 TES 中用自然语言发起任务。AI Agent 可调用应用工具，在对话中反馈执行进度与结果。
                </p>
                <MiniList>
                  <span>分析原始数据，按问题选取测量列并绘图查看趋势</span>
                  <span>编写和修改数据处理脚本，协助完成清洗和转换</span>
                  <span>解读和比较建模结果，整理拟合与验证指标的差异</span>
                </MiniList>
              </div>
              <figure>
                <video
                  src={agentAnalysisVideo}
                  aria-label="TES 内置 AI Agent 分析演示"
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                />
              </figure>
            </article>
          </div>
        </section>
        <section className="closing shell" id="about">
          <div>
            <div className="kicker">TEMPERATURE · DISPLACEMENT · INSIGHT</div>
            <h2>
              把更多时间留给判断，
              <br />
              而不是整理数据。
            </h2>
            <p>
              在 TES 中采集温度与位移、批量处理 CSV，再拟合和验证热误差模型。需要分析数据、调整处理脚本或比较模型时，可以直接在工作台里向 AI Agent 交代任务。
            </p>
          </div>
          <img src={icon} alt="TES" />
        </section>
      </main>
      <footer className="shell">
        <a className="brand" href="#top">
          <img src={icon} alt="" />
          <span>TES</span>
        </a>
        <p>Temperature · Displacement · Insight</p>
        <ContactLink
          className="footer-contact"
        />
        <span>© 2026 TES · v0.12.0</span>
      </footer>
    </>
  );
}

export default App;
