import { ArrowDown, ArrowRight } from "lucide-react";
import analysisOverview from "../../assets/analysis-light.png";
import csvTable from "../../assets/analysis/csv-table.png";
import csvMenu from "../../assets/analysis/csv-context-menu.png";
import pngPreview from "../../assets/analysis/png-preview.png";
import fileTree from "../../assets/analysis/file-tree.png";
import formulaEditor from "../../assets/analysis/formula-editor.png";
import historyPanel from "../../assets/analysis/history-panel.png";
import variablesPanel from "../../assets/analysis/variables-panel.png";
import batchDialog from "../../assets/analysis/batch-export-dialog.png";
import folderMenu from "../../assets/analysis/folder-context-menu.png";
import snippetsPanel from "../../assets/analysis/snippets-panel.png";
import plotWindow from "../../assets/analysis/plot-window.png";
import helpPanel from "../../assets/analysis/programming-help-panel.png";
import "./CollectDetail.css";
import "./AnalysisDetail.css";

const sections = [
  ["files", "浏览与预览文件"],
  ["formulas", "用公式分析数据"],
  ["scripts", "编写和复用脚本"],
  ["batch", "批量处理与导出"],
];

function Screenshot({ title, description, src, width, height, displayWidth, overview = false }) {
  return (
    <figure className={overview ? "collect-overview" : "analysis-screenshot"}>
      <img
        src={src}
        alt={description}
        width={width}
        height={height}
        style={displayWidth ? { width: displayWidth } : undefined}
        loading={overview ? "eager" : "lazy"}
      />
      <figcaption>{title}</figcaption>
    </figure>
  );
}

export default function AnalysisDetail() {
  return (
    <div className="collect-detail analysis-detail">
      <div className="collect-intro">
        <p>打开采集生成的 CSV，查看温度与位移数据。用 MATLAB 风格的公式筛选数据、计算统计量和绘制曲线，再将同一套处理步骤应用到多次实验，或把 CSV 导入误差建模。</p>
        <nav className="collect-index" aria-label="数据分析页目录">
          {sections.map(([id, title]) => (
            <a href={`#${id}`} key={id}>
              {title} <ArrowDown aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>

      <Screenshot
        overview
        src={analysisOverview}
        width={2560}
        height={1600}
        title="数据分析工作区总览"
        description="左侧文件树、公式编辑区和已载入的 CSV 数据表"
      />

      <section id="files" className="collect-section" aria-labelledby="files-heading">
        <h2 id="files-heading">浏览与预览文件</h2>
        <p>在左侧文件树中浏览实验目录。点目录前的箭头可就地展开或折叠，点目录名可切换到该目录。文件行显示名称和大小，当前加载的 CSV 带有眼睛图标。可按文件名搜索，或按名称、大小、修改时间排序。</p>
        <Screenshot
          src={fileTree}
          width={576}
          height={500}
          displayWidth={320}
          title="侧栏文件树"
          description="展开后的目录、文件大小和当前 CSV 的眼睛图标"
        />
        <p>双击 CSV 查看数据表，双击 PNG 打开图片预览。数据表、变量和图片可在不同标签页中切换。需要回到当前 CSV 时，点击侧栏的定位按钮。</p>
        <div className="collect-grid">
          <Screenshot
            src={csvTable}
            width={952}
            height={656}
            title="CSV 数据表"
            description="数据表中的时间、温度和位移列"
          />
          <Screenshot
            src={pngPreview}
            width={1333}
            height={919}
            title="PNG 预览"
            description="在图片标签页中预览温度和位移曲线"
          />
        </div>
        <h3>从右键菜单管理文件</h3>
        <p>右键点击文件夹，可在其中新建子文件夹、重命名、复制路径、打开所在位置，也可发起「批量处理文件夹」。右键点击文件，可打开或关闭预览、重命名、复制路径或打开所在位置。CSV 还可直接「导入为建模数据」或「导入为验证数据」。</p>
        <div className="collect-grid">
          <Screenshot
            src={csvMenu}
            width={300}
            height={300}
            title="CSV 右键菜单"
            description="打开 CSV，以及导入为建模数据和验证数据的入口"
          />
          <Screenshot
            src={folderMenu}
            width={300}
            height={300}
            title="文件夹右键菜单"
            description="新建文件夹和「批量处理文件夹」入口"
          />
        </div>
      </section>

      <section id="formulas" className="collect-section" aria-labelledby="formulas-heading">
        <h2 id="formulas-heading">用公式分析数据</h2>
        <p>
          在公式编辑器中按行号、列名或条件选取数据，计算均值、标准差，或做差分、归一化和移动平均。例如，用 <code>{'data(:, "T1")'}</code> 选中 T1 温度通道，再运行 <code>{'plot(data(:, "T1"))'}</code>，即可在独立图窗查看该通道的变化曲线。
        </p>
        <Screenshot
          src={plotWindow}
          width={988}
          height={834}
          displayWidth={600}
          title="独立图窗"
          description="由 plot 生成的 T1 温度曲线和坐标轴"
        />
        <p>公式可以计算中间变量，也可以直接修改数据表，例如新增计算列或删除无关的行列。查看处理结果后，可撤销本次修改，或将结果导出为 CSV。</p>
      </section>

      <section id="scripts" className="collect-section" aria-labelledby="scripts-heading">
        <h2 id="scripts-heading">编写和复用脚本</h2>
        <p>编辑器提供语法高亮、自动补全和实时语法提示。可从编程帮助里插入示例，在变量面板检查中间结果，或从历史记录调回以前执行过的公式。把常用公式收藏为片段，下次分析同类实验时可直接插入。</p>
        <Screenshot
          src={formulaEditor}
          width={1138}
          height={402}
          displayWidth={630}
          title="公式编辑器"
          description="带语法高亮的公式和缺少右圆括号的提示"
        />
        <div className="collect-grid analysis-panel-grid">
          <Screenshot
            src={helpPanel}
            width={1439}
            height={636}
            title="编程帮助面板"
            description="帮助面板中的函数分类和展开的绘图示例"
          />
          <Screenshot
            src={variablesPanel}
            width={973}
            height={497}
            title="变量面板"
            description="中间变量的名称、类型和维度"
          />
          <Screenshot
            src={historyPanel}
            width={1154}
            height={505}
            title="历史记录面板"
            description="已运行的公式、执行状态和将公式填回编辑器的操作"
          />
          <Screenshot
            src={snippetsPanel}
            width={864}
            height={499}
            title="片段库面板"
            description="脚本片段的分类、名称、标签和操作按钮"
          />
        </div>
      </section>

      <section id="batch" className="collect-section" aria-labelledby="batch-heading">
        <h2 id="batch-heading">批量处理与导出</h2>
        <p>在一份 CSV 上试好公式后，可从目录右键启动批量处理，也可手动添加或拖入多个 CSV。选定输出目录后，TES 会用编辑器里的当前公式逐个处理文件，并将结果写为 CSV。</p>
        <p>批量处理窗口会逐个显示成功、跳过或失败。输出目录已有同名结果时会跳过该文件。处理失败时，可查看每个文件的错误原因。</p>
        <Screenshot
          src={batchDialog}
          width={304}
          height={261}
          displayWidth={400}
          title="批量处理窗口"
          description="待处理的 CSV 列表、输出目录和开始批量处理按钮"
        />
        <a className="collect-next" href="../model/">
          了解如何用处理后的数据拟合和验证热误差模型 <ArrowRight aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
