import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ArrowLeft } from "lucide-react";
import Header from "./components/Header";
import AnalysisDetail from "./components/AnalysisDetail";
import CollectDetail from "./components/CollectDetail";
import ModelDetail from "./components/ModelDetail";
import { detailPages } from "./detailPages";
import "./styles.css";
import "./detail.css";

const detailComponents = {
  collect: CollectDetail,
  analysis: AnalysisDetail,
  model: ModelDetail,
};

function DetailPage({ pageKey }) {
  const page = detailPages[pageKey];
  const Content = detailComponents[pageKey];

  return (
    <>
      <Header home="../" />
      <main className="detail-page shell">
        <a className="detail-back" href="../#product">
          <ArrowLeft aria-hidden="true" /> 工作台总览
        </a>
        <h1>{page.title}</h1>
        <nav className="detail-nav" aria-label="功能详情">
          {Object.entries(detailPages).map(([key, item]) => (
            <a key={key} href={`../${key}/`} aria-current={key === pageKey ? "page" : undefined}>
              <span className={`accent-label ${item.color}`}>{item.title}</span>
            </a>
          ))}
        </nav>
        {Content ? (
          <Content />
        ) : (
          <section className="detail-content" aria-labelledby="detail-heading">
            <h2 id="detail-heading">功能说明</h2>
            <p>详细内容待补充。</p>
          </section>
        )}
      </main>
    </>
  );
}

const root = document.getElementById("root");

createRoot(root).render(
  <StrictMode>
    <DetailPage pageKey={root.dataset.page} />
  </StrictMode>,
);
