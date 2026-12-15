import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import overview from "../../assets/collect-light.png";
import portScan from "../../assets/collect/gt100-port-scan.png";
import connectivityTest from "../../assets/collect/dlen1-connectivity-test.png";
import temperatureTrends from "../../assets/collect/temperature-sparklines.png";
import displacementTrends from "../../assets/collect/displacement-sparklines.png";
import timedSettings from "../../assets/collect/timed-settings.png";
import ioSettings from "../../assets/collect/io-trigger-settings.png";
import dwellSettings from "../../assets/collect/range-dwell-settings.png";
import recordingStatus from "../../assets/collect/recording-status.png";
import quickCollection from "../../assets/collect/quick-collection.png";
import "./CollectDetail.css";

const sections = [
  ["devices", "设备接入"],
  ["monitoring", "实时监测"],
  ["sampling", "采样模式"],
  ["recording", "CSV 记录"],
];

const samplingModes = [
  {
    title: "定时采集",
    use: "适合观察长时间的温升与热漂移。",
    description: "有温度或位移数据时即可开始记录。先写入一行当前数据，再按设定间隔持续采样，直至手动停止。",
    screenshot: timedSettings,
    alt: "定时采集设置示例，采集间隔为 30 秒",
    height: 187,
  },
  {
    title: "IO 触发",
    use: "适合由外部信号触发的多点位移测量。",
    description: "通过 Keyence DL-NS1 接收 IO 信号。打开 IO 端口并开始采集后，每收到设定次数的信号，就将对应的多次位移测量合并写入一行。",
    screenshot: ioSettings,
    alt: "IO 触发设置示例，包含串口号与测量次数",
    height: 218,
  },
  {
    title: "范围停留",
    use: "适合依据测头接触状态触发的位移测量。",
    description: "采集位移时，TES 会跟踪最先检测到测头接触的通道。读数在设定的波动范围内保持到规定时长后触发测量，再按设定次数将测量结果合并写入一行。",
    screenshot: dwellSettings,
    alt: "范围停留设置示例，包含停留时长、稳定波动与测量次数",
    height: 249,
  },
];

function Screenshot({ src, alt, width, height, caption }) {
  return (
    <figure className="collect-screenshot">
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export default function CollectDetail() {
  return (
    <div className="collect-detail">
      <div className="collect-intro">
        <p>在同一工作区采集多通道温度与位移，实时查看传感器读数和变化曲线，再按实验条件将采样结果写入 CSV。</p>
        <nav className="collect-index" aria-label="数据采集页目录">
          {sections.map(([id, title]) => (
            <a href={`#${id}`} key={id}>
              {title} <ArrowDown aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>

      <figure className="collect-overview">
        <img
          src={overview}
          alt="TES 数据采集工作区，左侧是设备和采集设置，中间是实时读数，右侧是温度与位移曲线"
          width="2560"
          height="1600"
        />
        <figcaption>
          <span>定时采集中的设备状态、实时读数与通道曲线</span>
          <a href={overview} target="_blank" rel="noreferrer">
            查看原图 <ArrowUpRight aria-hidden="true" />
          </a>
        </figcaption>
      </figure>

      <section id="devices" className="collect-section" aria-labelledby="devices-heading">
        <h2 id="devices-heading">设备接入</h2>
        <div className="collect-grid">
          <article className="collect-card">
            <h3>温度采集</h3>
            <p>通过 USB 串口连接广数 GT100，读取接在采集盒上的 PT100 温度传感器。可以手动输入串口号，也可以自动扫描并连接。连接成功后，界面会显示设备序列号。</p>
            <Screenshot src={portScan} alt="GT100 串口输入框右侧的自动扫描按钮" width={288} height={259} caption="自动搜索并连接 GT100" />
          </article>
          <article className="collect-card">
            <h3>位移采集</h3>
            <p>通过以太网（TCP/IP）连接 Keyence DL-EN1，读取 GT2 P12K 等位移传感器的多通道数据。连接前可测试 IP 连通性，采集中断时会自动尝试重连，恢复后继续采集。</p>
            <Screenshot src={connectivityTest} alt="DL-EN1 的 IP 地址输入框右侧有连通性测试按钮" width={343} height={307} caption="连接 DL-EN1 前测试 IP 连通性" />
          </article>
        </div>
      </section>

      <section id="monitoring" className="collect-section" aria-labelledby="monitoring-heading">
        <h2 id="monitoring-heading">实时监测</h2>
        <p className="collect-lead">同时查看各通道的实时读数和近期趋势。通过折线图图例切换通道的显示状态，聚焦实验中关心的测点。</p>
        <div className="collect-grid">
          <article className="collect-card">
            <h3>温度读数与相对色阶</h3>
            <p>用颜色区分各通道温度的相对高低，并在读数旁查看近期变化。相对色阶可在设置中开启或关闭。也可设置有效温度范围，过滤断线或短路产生的超范围读数。</p>
            <Screenshot src={temperatureTrends} alt="各温度通道的彩色读数与对应的迷你趋势图" width={267} height={319} />
          </article>
          <article className="collect-card">
            <h3>位移读数与突变提示</h3>
            <p>位移以毫米显示，保留四位小数。检测到读数突变时，迷你趋势图会以红色底色提示，便于定位变化较大的通道。</p>
            <Screenshot src={displacementTrends} alt="三路位移读数及带红色提示的迷你趋势图" width={232} height={114} />
          </article>
        </div>
      </section>

      <section id="sampling" className="collect-section" aria-labelledby="sampling-heading">
        <h2 id="sampling-heading">采样模式</h2>
        <p className="collect-lead">实时监测会持续更新。写入 CSV 的时机由采样模式决定，可按固定间隔、外部信号或位移稳定状态记录。</p>
        <div className="collect-grid collect-modes">
          {samplingModes.map(({ title, use, description, screenshot, alt, height }) => (
            <article className="collect-card" key={title}>
              <h3>{title}</h3>
              <p className="collect-mode-use">{use}</p>
              <p>{description}</p>
              <Screenshot src={screenshot} alt={alt} width={212} height={height} />
            </article>
          ))}
        </div>
      </section>

      <section id="recording" className="collect-section" aria-labelledby="recording-heading">
        <h2 id="recording-heading">CSV 记录</h2>
        <div className="collect-grid">
          <article className="collect-card">
            <h3>查看记录进度</h3>
            <p>选择输出目录后，TES 按开始记录的时间命名文件，例如 <code>20261215_110047.csv</code>。记录时，状态栏显示录制时长、采样模式、文件名和采样点数。</p>
            <p>定时采集的位移列以 <code>D1</code>、<code>D2</code> 命名。IO 触发和范围停留会按测量次序展开位移列，例如 <code>D1_2</code> 对应通道 1 的第 2 次测量。</p>
            <Screenshot src={recordingStatus} alt="记录状态栏显示录制时长、采样模式、CSV 文件名和采样点数" width={360} height={28} />
          </article>
          <article className="collect-card">
            <h3>用快捷采集启动重复实验</h3>
            <p>设备连接与采样参数会自动保存。下次实验可在命令面板选择对应的快捷采集命令，连接已配置的设备并开始记录。</p>
            <Screenshot src={quickCollection} alt="命令面板中的 IO 触发采集、定时触发采集和范围停留采集命令" width={322} height={171} />
          </article>
        </div>
        <a className="collect-next" href="../analysis/">
          了解如何分析采集的数据 <ArrowRight aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
