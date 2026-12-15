import { ArrowDown, ArrowRight } from "lucide-react";
import modelOverview from "../../assets/model-light.png";
import "./CollectDetail.css";
import "./ModelDetail.css";

const sections = [
  ["data", "导入与预览数据"],
  ["correlation", "聚类与相关性分析"],
  ["regression", "拟合热误差模型"],
  ["validation", "验证与自动调参"],
  ["details", "调整系数与导出详情"],
  ["optimization", "用遗传算法筛选测点"],
];

const screenshots = import.meta.glob("../../assets/model/*.png", {
  eager: true,
  import: "default",
});

function Screenshot({ name, title, size }) {
  const src = screenshots[`../../assets/model/${name}.png`];
  const className = size ? `model-screenshot model-screenshot-${size}` : "model-screenshot";

  return (
    <figure className={className}>
      <div className="model-screenshot-media">
        {src ? (
          <img src={src} alt="" loading="lazy" />
        ) : (
          <span>截图待补充</span>
        )}
      </div>
      <figcaption>{title}</figcaption>
    </figure>
  );
}

export default function ModelDetail() {
  return (
    <div className="collect-detail model-detail">
      <div className="collect-intro">
        <p>把采集或分析后的 CSV 导入 TES，用温度测点拟合热误差。先通过聚类和相关性分析挑选测点，再用另一批实验数据验证预测效果，并查看各次实验的误差和残差。</p>
        <nav className="collect-index" aria-label="误差建模页目录">
          {sections.map(([id, title]) => (
            <a href={`#${id}`} key={id}>
              {title} <ArrowDown aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>

      <figure className="collect-overview">
        <img
          src={modelOverview}
          width={2560}
          height={1600}
          alt="左侧建模设置、中间的模型系数和误差指标，以及右侧按实验文件排列的拟合曲线"
        />
        <figcaption>误差建模工作区总览</figcaption>
      </figure>

      <section id="data" className="collect-section" aria-labelledby="data-heading">
        <h2 id="data-heading">导入与预览数据</h2>
        <p>在「数据导入」中切换「建模」或「验证」，将对应的 CSV 拖入页面，或点击「添加数据」。也可在数据分析页右键导入。每组数据可包含多次实验，TES 会检查列结构并将匹配的文件合并。</p>
        <p>点击「范围设置」，指定温度列和误差列各自的起止列。用颜色预览核对列的归属，再到「数据预览」查看温度折线、误差折线和数据表格，按文件检查每次实验的数据。</p>
        <div className="collect-grid">
          <Screenshot name="data-import-panel" title="数据导入面板" />
          <Screenshot name="column-range-dialog" title="列范围设置对话框" />
          <Screenshot name="data-preview" title="数据预览" size="wide" />
        </div>
      </section>

      <section id="correlation" className="collect-section" aria-labelledby="correlation-heading">
        <h2 id="correlation-heading">聚类与相关性分析</h2>
        <p>在「聚类分析」中设置分组数，选择 K 均值聚类（KMeans）或模糊聚类（FCM），再运行「温度聚类」。在结果中查看哪些温度测点的变化趋势相近。</p>
        <p>运行「相关分析」，选择要观察的误差列，用 Pearson、Spearman 或灰色关联度比较温度测点与误差的关系。结果会列出各组中与该误差列关联最强的测点，可据此缩小回归建模时的候选范围。</p>
        <div className="collect-grid">
          <Screenshot name="clustering-panel" title="聚类分析面板" size="centered" />
          <Screenshot name="clustering-result" title="聚类结果" />
          <Screenshot name="correlation-result" title="相关分析结果" />
        </div>
      </section>

      <section id="regression" className="collect-section" aria-labelledby="regression-heading">
        <h2 id="regression-heading">拟合热误差模型</h2>
        <p>在「回归建模」中勾选参与拟合的温度列，并指定要预测的一列误差。选择普通最小二乘（OLS）、Ridge 或 LASSO，按需设置是否拟合常数项，然后点击「线性回归」。</p>
        <p>拟合完成后，查看模型系数及全部数据或单个文件的拟合指标。切换「拟合/实际」和「残差」曲线，可以看到模型在哪些时段贴近实测，以及偏差集中在哪里。</p>
        <div className="collect-grid model-regression-grid">
          <Screenshot name="regression-panel" title="回归建模面板" size="compact" />
          <Screenshot name="regression-result" title="回归结果" />
          <Screenshot name="regression-predicted-actual" title="预测与实际曲线" />
          <Screenshot name="regression-residual" title="残差曲线" />
        </div>
      </section>

      <section id="validation" className="collect-section" aria-labelledby="validation-heading">
        <h2 id="validation-heading">验证与自动调参</h2>
        <p>导入单独的验证数据，选择已完成回归的误差列，点击「模型验证」。按文件查看预测值与实测值的曲线和残差，用 RMSE 衡量总体偏差、用 MaxAE 检查最大绝对偏差，并用 MBE 判断预测整体偏高还是偏低。</p>
        <p>使用 Ridge 或 LASSO 时，可以打开「自动调参」，按验证数据上的 RMSE 或 MAE 比较不同的正则化强度 λ。搜索结束后查看各候选值的得分，再应用最佳模型。</p>
        <div className="collect-grid">
          <Screenshot name="validation-result" title="验证结果与预测曲线" size="large" />
          <Screenshot name="regression-tuning-window" title="自动调参窗口" size="large" />
        </div>
      </section>

      <section id="details" className="collect-section" aria-labelledby="details-heading">
        <h2 id="details-heading">调整系数与导出详情</h2>
        <p>在回归结果卡片中可手动调整温度系数和常数项，观察指标与曲线的变化，也可恢复算法算出的参数。调整前可先打开独立的详情窗口，保留当时的指标和曲线，方便对照。</p>
        <p>从「指标详情」查看所用算法、参数、模型系数和各文件的指标，并将回归或验证详情导出为 Markdown。</p>
        <div className="collect-grid">
          <Screenshot name="coefficient-panel" title="模型系数编辑" />
          <Screenshot name="regression-details-window" title="回归详情窗口" size="large" />
        </div>
      </section>

      <section id="optimization" className="collect-section" aria-labelledby="optimization-heading">
        <h2 id="optimization-heading">用遗传算法筛选测点</h2>
        <p>温度测点较多时，可在「优化算法」面板设置交叉验证折数、种群大小和迭代代数。选定要预测的误差列后，TES 会在已确认的温度列范围内搜索测点组合，用合并建模数据的 K 折交叉验证比较各组合的平均 RMSE。</p>
        <p>在「优化结果」中查看入选测点，以及每一代的最佳交叉验证误差和种群平均误差。可用入选测点重新拟合，再用验证数据检查预测效果。</p>
        <div className="collect-grid">
          <Screenshot name="optimization-panel" title="优化算法面板" />
          <Screenshot name="optimization-result" title="优化结果与收敛曲线" size="large" />
        </div>
        <a className="collect-next" href="../analysis/">
          查看如何在数据分析页整理建模数据 <ArrowRight aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
