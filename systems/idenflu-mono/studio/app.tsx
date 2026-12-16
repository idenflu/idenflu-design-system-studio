import * as React from "react";
import { createRoot } from "react-dom/client";
import { DocumentShell, Overview, notFoundRouteId, useDocumentRoute } from "./shell";
import { DocumentNotFound, LayoutNotFound } from "./not-found";
import { documentPages } from "./pages";
import { UsageExample } from "./usage-example";
import completeExamples from "./dist/complete-examples.json";
import { SidebarLayoutSample } from "./layout-samples";

function DocumentationApp() {
  const current = useDocumentRoute();
  const { route } = current;
  const page = documentPages[route];
  const Page = route === "overview" ? Overview : route === notFoundRouteId ? DocumentNotFound : page?.Page;
  const complete = completeExamples[route as keyof typeof completeExamples];
  const code = complete || page?.usage;

  return (
    <DocumentShell current={current}>
      {Page && <Page key={route} />}
      {code && !page?.inlineUsage && <UsageExample key={`code-${route}`} code={code} complete={Boolean(complete)} />}
    </DocumentShell>
  );
}

function App() {
  const layout = new URLSearchParams(location.search).get("layout");
  if (layout === "sidebar") return <SidebarLayoutSample />;
  if (layout !== null) return <LayoutNotFound layout={layout} />;
  return <DocumentationApp />;
}
createRoot(document.getElementById("root")!).render(<App />);
