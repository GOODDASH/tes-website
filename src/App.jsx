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
  Network,
  Play,
  RadioTower,
  RefreshCw,
  Search,
  Square,
  TerminalSquare,
  X,
} from "lucide-react";
import analysisDark from "../assets/analysis-dark.png";
import analysisLight from "../assets/analysis-light.png";
import advancedChartDark from "../assets/advanced-chart-dark.gif";
import advancedChartLight from "../assets/advanced-chart-light.gif";
import agentControlDark from "../assets/agent-control-dark.gif";
import agentControlLight from "../assets/agent-control-light.gif";
import applySnippetDark from "../assets/apply-snippet-dark.gif";
import applySnippetLight from "../assets/apply-snippet-light.gif";
import collectDark from "../assets/collect-dark.png";
import collectLight from "../assets/collect-light.png";
import collectShortcutDark from "../assets/collect-shortcut-dark.gif";
import collectShortcutLight from "../assets/collect-shortcut-light.gif";
import editorDark from "../assets/editor-dark.gif";
import editorLight from "../assets/editor-light.gif";
import comDark from "../assets/com-dark.png";
import comLight from "../assets/com-light.png";
import icon from "../assets/icon.png";
import logDark from "../assets/log-dark.png";
import logLight from "../assets/log-light.png";
import modelDark from "../assets/model-dark.png";
import modelLight from "../assets/model-light.png";
import regressionDark from "../assets/regression-dark.gif";
import regressionLight from "../assets/regression-light.gif";
import gpuiComponent from "../assets/gpui-component.svg";
import gpuiComponentDark from "../assets/gpui-component-dark.svg";
import rustLogo from "../assets/rust.svg";
import rustLogoDark from "../assets/rust-dark.svg";
import Header, { Arrow, ContactLink } from "./components/Header";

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
    title: "探索式公式分析",
    text: "围绕 CSV 编写接近 MATLAB 的多语句公式，用 data(行, 列) 完成选择、矩阵运算与赋值；编辑器实时诊断错误，分析结果可追溯、可收藏、可复用。",
    tags: ["MATLAB 风格", "矩阵与切片", "历史/收藏"],
  },
  {
    icon: Network,
    number: "03",
    title: "误差建模流水线",
    text: "从 FCM/KMeans 聚类、相关性分析到多元回归与 GA 特征选择；支持导入独立验证数据，并手动微调模型参数后重新验证。",
    tags: ["FCM/KMeans", "独立验证集", "参数微调"],
  },
  {
    icon: BarChart3,
    number: "04",
    title: "交互式实时图表",
    text: "自研 Canvas 图表支持缩放、平移、图例控制、平滑、网格与绝对/相对值切换；界面 120fps 刷新。",
    tags: ["Canvas", "缩放/平移", "相对值"],
  },
  {
    icon: TerminalSquare,
    number: "05",
    title: "tesctl 命令行",
    text: "tesctl 不只是页面切换工具：它把采集、分析与建模流程暴露给脚本、CI 和 AI Agent，让终端可以直接控制已运行的 TES。",
    tags: ["CLI", "Script / CI", "AI Agent"],
  },
  {
    icon: LayoutDashboard,
    number: "06",
    title: "跨平台工程体验",
    text: "单实例锁、流式 IPC、主题、缩放、快捷键与通知系统组成一致的桌面外壳，跨页面保留稳定的操作习惯。",
    tags: ["tesctl 控制", "主题/缩放", "快捷键"],
  },
];

const showcaseData = {
  collect: {
    label: "数据采集",
    title: "从设备接入到 CSV 记录，实时看见变化。",
    text: "GT100 温度与 DL-EN1 位移在同一工作区实时刷新。定时采集、范围停留与 IO 触发覆盖不同实验节奏，开始记录后自动抑制系统休眠，并将结果持续写入 CSV。",
    images: { light: collectLight, dark: collectDark },
    color: "lime",
    facts: [
      ["GT100 + DL-EN1", "设备接入"],
      ["3 种", "采样模式"],
    ],
    badge: "LIVE · GT100 + DL-EN1",
  },
  analysis: {
    label: "数据分析",
    title: "把原始 CSV 变成可追问的数据流。",
    text: "直接打开 CSV，在带行号的编辑器里用 MATLAB 风格语法完成数据选择、矩阵运算、聚合与 plot；变量可跨语句共享。执行历史自动保存，常用公式还能进入片段库，一键填入并执行。",
    images: { light: analysisLight, dark: analysisDark },
    color: "blue",
    facts: [
      ["1000 条", "公式历史上限"],
      ["MATLAB 风格", "公式语法"],
    ],
    badge: "FORMULA · READY",
  },
  model: {
    label: "误差建模",
    title: "从测点关系到可验证的误差模型。",
    text: "从多文件导入与合并开始，串起 FCM/KMeans、Pearson/Spearman/灰色关联、多元回归、验证集评估和 GA 特征选择；模型参数可手动微调并重新验证。",
    images: { light: modelLight, dark: modelDark },
    color: "violet",
    facts: [
      ["FCM / KMeans", "聚类算法"],
      ["GA + CV", "测点优化"],
    ],
    badge: "MODEL · OPTIMIZED",
  },
  com: {
    label: "串口调试",
    title: "让每一帧 raw byte 都可见。",
    text: "HEX / ASCII 即时切换、8N1 串口参数、接收区节流、可折叠输出与发送历史，为设备联调保留足够的低层可见性。",
    images: { light: comLight, dark: comDark },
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
    images: { light: logLight, dark: logDark },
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

function ProductExplorer({ dark }) {
  const [page, setPage] = useState("collect");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const lightboxCloseRef = useRef(null);
  const data = showcaseData[page];
  const screenshot = data.images[dark ? "dark" : "light"];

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
        </div>
        <div className="product-image-wrap">
          <div className="image-meta">
            <span>{dark ? "DARK" : "LIGHT"} THEME</span>
            <span>2560 × 1600</span>
          </div>
          <ScreenshotFrame
            src={screenshot}
            alt={`${data.label} TES ${dark ? "深色" : "浅色"}主题界面`}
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
              <span>
                {data.label} · {dark ? "DARK" : "LIGHT"} THEME
              </span>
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
  const [dark, setDark] = useState(true);
  const heroScreenshot = dark ? collectDark : collectLight;
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  return (
    <>
      <Header
        dark={dark}
        onToggleTheme={() => setDark((currentTheme) => !currentTheme)}
      />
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
            TES
            是面向温度与误差测量的一体化热误差实验工作台：从数据采集、到数据处理、数据分析可视化与误差建模，都在一个高性能桌面应用中完成。
          </p>
          <div className="tech-highlight hero-tech">
            <div className="tech-logos" aria-label="Rust 与 gpui-component">
              <img className="tech-logo rust-logo" src={dark ? rustLogoDark : rustLogo} alt="Rust" />
              <span className="tech-plus" aria-hidden="true">+</span>
              <img
                className="tech-logo gpui-logo"
                src={dark ? gpuiComponentDark : gpuiComponent}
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
                <b>tesctl</b>
                <small>终端控制能力</small>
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
              <strong>终端控制</strong>
              <span>tesctl · 自动化 · Agent</span>
            </li>
            <li>
              <strong>跨平台</strong>
              <span>Windows · macOS · Linux</span>
            </li>
          </ul>
          <div className="hero-window">
            <img
              className="hero-screenshot"
              src={heroScreenshot}
              alt={`${dark ? "深色" : "浅色"}主题下的 TES 数据采集页：GT100 温度与 DL-EN1 位移监控界面`}
            />
            <div className="window-glow" />
          </div>
        </section>
        <ProductExplorer dark={dark} />
        <section className="section shell" id="features">
          <div className="kicker">CAPABILITY MAP</div>
          <div className="section-title">
            <h2>
              复杂实验真正需要的能力，
              <br />
              都在这里。
            </h2>
            <p>
              一套共享的界面外壳，五个各司其职的工作页面，再由同一套公式引擎、图表栈、算法库与 CLI 接口贯穿其中。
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
                <span className="showcase-no">01 / 05</span>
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
                  <span>快捷键与状态反馈，快速开始采集</span>
                  <span>sparkline 迷你趋势图，实时掌握变化</span>
                  <span>CSV 可拖放、可监听、可导出</span>
                </MiniList>
              </div>
              <figure>
                <img
                  src={dark ? collectShortcutDark : collectShortcutLight}
                  alt="TES 数据采集快捷操作演示"
                />
              </figure>
            </article>
            <article className="showcase shell">
              <div className="showcase-copy">
                <span className="showcase-no">02 / 05</span>
                <p className="showcase-label">分析 <FlowArrow /> 建模</p>
                <h3>
                  公式即数据流，
                  <br />
                  图表即反馈。
                </h3>
                <p>
                  用 data(行, 列) 选择和修改数据，变量跨语句共享，plot 即时开新 Tab。历史面板记录每次执行，支持搜索、
                  成功/失败筛选、填入、复制与收藏；常用公式保存到片段库后，可按分类和标签管理，
                  预览内容并一键填入执行。
                </p>
                <MiniList>
                  <span>MATLAB 风格索引、矩阵运算与逻辑筛选</span>
                  <span>最多 1000 条执行历史，可搜索与按结果筛选</span>
                  <span>历史条目支持填入、复制、收藏与保存为片段</span>
                  <span>片段库支持分类、标签、预览与一键填入执行</span>
                  <span>20 步撤销栈，随时回到原始数据</span>
                </MiniList>
              </div>
              <figure className="reverse-accent">
                <img
                  src={dark ? applySnippetDark : applySnippetLight}
                  alt="TES 数据分析页的公式片段库与执行说明演示"
                />
              </figure>
            </article>
            <article className="showcase shell">
              <div className="showcase-copy">
                <span className="showcase-no">03 / 05</span>
                <p className="showcase-label">编辑 <FlowArrow /> 执行</p>
                <h3>
                  公式随手写，
                  <br />
                  思路不被打断。
                </h3>
                <p>
                  应用内置接近 MATLAB 语法的公式编辑器，支持多行公式、矩阵与切片运算、变量跨语句共享、智能补全、语义高亮与实时诊断；
                  从输入、执行到结果查看都在同一工作台完成，提供 IDE 级的公式编辑体验。
                </p>
                <MiniList>
                  <span>智能补全：变量、函数与列名随写随提示</span>
                  <span>实时诊断输入错误，并精确标记对应位置</span>
                  <span>快捷操作与即时反馈，输入即可执行并查看结果</span>
                </MiniList>
              </div>
              <figure>
                <img
                  src={dark ? editorDark : editorLight}
                  alt="TES 公式编辑器的多行输入、自动补全、语义高亮与实时诊断演示"
                />
              </figure>
            </article>
            <article className="showcase shell">
              <div className="showcase-copy">
                <span className="showcase-no">04 / 05</span>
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
                  <span>相对值切换，快速对齐变化趋势</span>
                  <span>平滑处理，降低噪声干扰</span>
                  <span>缩放与图例控制，聚焦关键曲线</span>
                  <span>自动降采样，长序列浏览依然流畅</span>
                  <span>触控板手势，缩放平移更自然</span>
                  <span>交互式图例，按需聚焦或隐藏曲线</span>
                </MiniList>
              </div>
              <figure>
                <img
                  src={dark ? advancedChartDark : advancedChartLight}
                  alt="TES 交互式图表的缩放、平移、平滑与图例控制演示"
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
                  误差建模从测点关系开始：用 FCM/KMeans 识别行为相近的通道，
                  用 Pearson、Spearman 和灰色关联找到与误差最相关的特征，再以多元线性回归拟合模型；
                  导入独立验证数据评估泛化表现，还可手动微调截距与各项系数并重新验证。
                </p>
                <MiniList>
                  <span>FCM / KMeans 按通道行为识别测点组</span>
                  <span>Pearson / Spearman / 灰色关联筛选相关特征</span>
                  <span>聚类摘要与相关性详情，在同一视图连续追踪</span>
                  <span>在独立验证数据集上查看预测值、实际值、残差与误差指标</span>
                  <span>手动微调模型参数，并立即用验证数据重新检验</span>
                </MiniList>
              </div>
              <figure className="reverse-accent">
                <img
                  src={dark ? regressionDark : regressionLight}
                  alt="TES 误差建模页的聚类、线性回归、验证集评估与模型参数微调演示"
                />
              </figure>
            </article>
            <article className="showcase shell">
              <div className="showcase-copy">
                <span className="showcase-no">06 / 06</span>
                <p className="showcase-label">分析 <FlowArrow /> 自动化</p>
                <h3>
                  让实验流程，
                  <br />
                  也能在终端复现。
                </h3>
                <p>
                  tesctl 是脚本和 AI Agent 的终端入口。脚本可以串起连接设备、开始采样、打开 CSV、
                  写入并执行公式、启动分析任务，再导出结果；长任务进度通过流式事件回传，
                  UI、CI 和终端都能看到同一份状态。
                </p>
                <MiniList>
                  <span>终端直接控制已运行的 TES，适合脚本、CI 与 AI Agent</span>
                  <span>采集、分析、建模命令可以按实验流程组合</span>
                  <span>GUI、CLI 与自动化脚本共享同一套业务流</span>
                  <span>长任务流式回传，进度可观察且不阻塞交互</span>
                </MiniList>
              </div>
              <figure>
                <img
                  src={dark ? agentControlDark : agentControlLight}
                  alt="TES 通过 AI Agent 与 tesctl 控制实验流程的演示"
                />
              </figure>
            </article>
          </div>
        </section>
        <section className="engineering shell" id="engineering">
          <div className="engineering-head">
            <div>
              <div className="kicker">ENGINEERED FOR THE FIELD</div>
              <h2>
                桌面级体验，
                <br />
                <em>现场级可靠性。</em>
              </h2>
            </div>
            <p>
              TES 的复杂度藏在一致的工程约束之后：阻塞 I/O 由后台线程处理，协议层校验输入，长任务通过流式事件保持可观察，设备采集与分析过程不必牺牲桌面交互。
            </p>
          </div>
          <div className="engineering-grid">
            <article>
              <span>01</span>
              <h3>共享 UI 外壳</h3>
              <p>
                TitleBar、Activity Bar、StatusBar、通知、主题和缩放在五个页面之间保持一致；侧边栏、快捷键与状态反馈形成统一工作习惯。
              </p>
              <div className="code-chip">
                BasePage · SettingArea · NotificationService
              </div>
            </article>
            <article>
              <span>02</span>
              <h3>非阻塞长任务</h3>
              <p>
                GA、ConnectAll 等长任务与二次启动转发不占用主线程；客户端中途断开时，后台工作仍可继续并留下日志。
              </p>
              <div className="code-chip">WireSink::progress · try_send</div>
            </article>
            <article>
              <span>03</span>
              <h3>tesctl 终端控制</h3>
              <p>
                Unix Domain Socket 与 Windows Named Pipe 上的行分隔 JSON 协议 + 单实例锁，让脚本、CI 和 AI Agent 与 UI 共享同一份 TES 状态，长任务以流式事件即时回写进度。
              </p>
              <div className="code-chip">terminal · stream · ui-shared</div>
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
              使用 Rust、GPUI 与 gpui-component 构建，TES 将设备采集、CSV 分析、图表探索、误差建模与 tesctl 自动化连成一条可复用的实验工作流；脚本和 AI Agent 也能通过终端直接参与其中。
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
        <span>© 2026 TES · v0.6.0</span>
      </footer>
    </>
  );
}

export default App;
