import { Children, cloneElement, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Braces,
  Check,
  LayoutDashboard,
  Maximize2,
  MessageSquare,
  Network,
  RadioTower,
} from "lucide-react";
import analysisLight from "../assets/analysis-light.png";
import agentAnalysisVideo from "../assets/agent-side.mp4";
import analysisDemoVideo from "../assets/analysis-page.mp4";
import modelDemoVideo from "../assets/model-page.mp4";
import collectLight from "../assets/collect-light.png";
import collectShortcutVideo from "../assets/collect-page.mp4";
import comLight from "../assets/com-light.png";
import chartDetailsVideo from "../assets/tes-chart.mp4";
import icon from "../assets/icon.png";
import logLight from "../assets/log-light.png";
import modelLight from "../assets/model-light.png";
import gpuiComponent from "../assets/gpui-component.svg";
import rustLogo from "../assets/rust.svg";
import polarsLogo from "../assets/polars.svg";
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
    text: "用 MATLAB 风格脚本筛选、计算和变换数据。可对多个 CSV 应用同一套处理步骤，并批量导出结果。",
    tags: ["MATLAB 风格", "脚本片段", "批量导出"],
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
    text: "图表支持超长序列、缩放、平移、图例控制、平滑、网格、绝对/相对值切换、数据点标注与图片导出。",
    tags: ["Canvas", "缩放/平移", "相对值"],
  },
  {
    icon: MessageSquare,
    number: "05",
    title: "AI Agent",
    text: "用自然语言发起任务，让 Agent 协助分析原始数据、编辑处理脚本和比较建模结果。",
    tags: ["AI", "脚本编辑", "模型对比"],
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
    title: "从连接设备到 CSV 记录，实时看见变化。",
    text: "温度与位移数据在同一工作区实时刷新。三种采样规则覆盖不同实验需求，开始记录后自动抑制系统休眠，并将结果持续写入 CSV。",
    screenshot: collectLight,
    color: "lime",
    facts: [
      ["Sparkline", "迷你趋势图"],
      ["3 种", "采样模式"],
    ],
    badge: "LIVE · GT100 + DL-EN1",
  },
  analysis: {
    label: "数据分析",
    title: "一份处理脚本，复用到一批实验数据。",
    text: "用 MATLAB 风格脚本筛选、计算和转换数据，再用 plot 在独立图窗查看结果。可将同一份脚本批量应用到多个 CSV，并将数据导出到指定目录。",
    screenshot: analysisLight,
    color: "blue",
    facts: [
      ["MATLAB", "公式语法"],
      ["AI", "自然语言处理"],
    ],
    badge: "FORMULA · BATCH",
  },
  model: {
    label: "误差建模",
    title: "从温度点筛选到可验证的误差模型。",
    text: "聚类、相关性分析和二进制优化算法，到Ridge 与 Lasso 回归。用独立数据验证模型，并导出模型参数、拟合和验证指标。",
    screenshot: modelLight,
    color: "violet",
    facts: [
      ["GA", "优化算法选择温度点"],
      ["Elasticnet", "正则化回归"],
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
      ["HEX/ASCII", "收发模式"],
      ["8N1", "串口帧格式"],
    ],
    badge: "SERIAL · COM2",
  },
  log: {
    label: "日志查看",
    title: "让每条异常都带着上下文。",
    text: "实时日志与历史日志统一浏览：当前日志每 500ms 增量刷新，历史文件按需加载；四级筛选、暂停滚动和虚拟列表让定位更快。",
    screenshot: logLight,
    color: "red",
    facts: [
      ["500 ms", "增量刷新"],
      ["4 级", "日志筛选"],
    ],
    badge: "LOG · LIVE",
  },
};

const pageEntries = Object.entries(showcaseData);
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
            不是独立的页面
            <br />
            <em>是一套完整工作台。</em>
          </h2>
        </div>
        <p>
          从设备采集到模型评估，TES
          把采集、分析、建模与调试放在同一个上下文里。点击左侧页面，看看每个工作区如何衔接。
        </p>
      </div>
      <div className="product-explorer">
        <div className="product-tabs">
          {pageEntries.map(([key, { label }], index) => (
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
            <span /> 专注机床热误差 <Arrow />
          </a>
          <h1>
            让实验数据
            <br />
            <em>真正产生洞见</em>
          </h1>
          <p className="hero-copy">
            TES（Thermal Error System）是面向温度与位移测量的热误差实验 AI 工作台，覆盖数据采集、处理、可视化和回归建模。
          </p>
          <div className="tech-highlight hero-tech">
            <div className="tech-logos" aria-label="Rust、gpui-component 与 Polars">
              <img className="tech-logo rust-logo" src={rustLogo} alt="Rust" />
              <span className="tech-plus" aria-hidden="true">+</span>
              <img
                className="tech-logo gpui-logo"
                src={gpuiComponent}
                alt="gpui-component"
              />
              <span className="tech-plus" aria-hidden="true">+</span>
              <img className="tech-logo" src={polarsLogo} alt="Polars" />
            </div>
            <div className="tech-highlight-copy">
              <span className="tech-label">
                RUST +{" "}
                <a href="https://gpui-kit.com" target="_blank" rel="noreferrer">
                  GPUI Kit <ArrowUpRight aria-hidden="true" />
                </a>{" + "}
                <a href="https://pola.rs/" target="_blank" rel="noreferrer">
                  Polars <ArrowUpRight aria-hidden="true" />
                </a>
              </span>
              <h3>系统级可靠性，桌面级流畅度。</h3>
              <p>
                Rust、GPUI、Polars 共同驱动高密度数据界面。
              </p>
            </div>
            <div className="tech-metrics">
              <span>
                <b>Rust</b>
                <small>内存安全</small>
              </span>
              <span>
                <b>GPUI</b>
                <small>GPU 加速渲染</small>
              </span>
              <span>
                <b>Polars</b>
                <small>列式并行计算</small>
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
              <strong>AI Agent</strong>
              <span>自然语言描述任务</span>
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
                采集只是起点。TES
                让原始信号、处理脚本、图表和误差模型保持在同一个上下文里。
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
                  可直接进入分析工作台，减少中间搬运。
                </p>
                <MiniList>
                  <span>录制自动防止系统休眠</span>
                  <span>sparkline 迷你趋势图，实时掌握变化</span>
                  <span>三种采样模式：定时 / 范围 / IO</span>
                  <span>结束显示数据摘要，可直接导入处理</span>
                  <span>快捷键与状态反馈，快速开始采集</span>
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
                <span className="showcase-no">02 / 05</span>
                <p className="showcase-label">原始数据 <FlowArrow /> 建模数据</p>
                <h3>
                  公式即数据流，
                  <br />
                  图表即反馈。
                </h3>
                <p>
                  用 <code>data(行, 列)</code> 选择和修改数据，通过 <code>plot</code> 在独立图窗查看曲线，批量应用脚本。
                </p>
                <MiniList>
                  <span>Dock 布局，随心组织</span>
                  <span>MATLAB 风格索引、矩阵运算与逻辑筛选</span>
                  <span>按关键字或执行结果查找历史，复用运行过的代码</span>
                  <span>将常用处理脚本保存为片段，按分类和标签管理</span>
                  <span>支持撤销栈，随时回到原始数据</span>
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
                <span className="showcase-no">03 / 05</span>
                <p className="showcase-label">聚类 <FlowArrow /> 回归 <FlowArrow /> 验证</p>
                <h3>
                  先找到关系，
                  <br />
                  再建立模型。
                </h3>
                <p>
                  用聚类和相关性算法分析筛选测点，再选择OLS、Ridge 或 Lasso 拟合模型。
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
                <video
                    src={modelDemoVideo}
                    aria-label="TES 建模分析页演示"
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
                <span className="showcase-no">04 / 05</span>
                <p className="showcase-label">AI Agent</p>
                <h3>
                  AI 原生支持，
                  <br />
                  辅助处理分析。
                </h3>
                <p>
                  在 TES 中用自然语言发起任务。AI Agent 可调用应用工具，在对话中反馈执行进度与结果。
                </p>
                <MiniList>
                  <span>分析原始数据，按问题选取测量列并绘图查看趋势</span>
                  <span>编写和修改数据处理脚本，协助完成清洗和转换</span>
                  <span>解读和比较建模结果，整理拟合与验证指标的差异</span>
                  <span>另有独立tesctl.exe供外部Agent或自动化脚本调用</span>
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
                        <article className="showcase shell">
              <div className="showcase-copy">
                <span className="showcase-no">05 / 05</span>
                <p className="showcase-label">TES Chart</p>
                <h3>
                  每一处细节，
                  <br />
                  图中都可见。
                </h3>
                <p>
                  发现曲线突变时，放大对应时段，移动光标对比同一时刻各测点的读数，看看哪些通道也出现了波动。
                </p>
                <MiniList>
                  <span>点击图例隐藏无关曲线，聚焦要对比的测点</span>
                  <span>标注峰值和拐点，保留关键读数</span>
                  <span>设置坐标轴名称和单位，将当前视图导出为 SVG</span>
                  <span>触控板手势、键盘导航、自由选区缩放统统支持</span>
                </MiniList>
              </div>
              <figure>
                <video
                  src={chartDetailsVideo}
                  aria-label="TES Chart 图表数据详情演示"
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
        <ContactLink
          className="footer-contact"
        />
        <span>© 2026 TES · v0.12.0</span>
      </footer>
    </>
  );
}

export default App;
