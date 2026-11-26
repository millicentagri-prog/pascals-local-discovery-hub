import { createFileRoute, notFound } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { StoreDetail } from "@/components/StoreDetail";
import { RETAIL } from "@/lib/stores";

export const Route = createFileRoute("/retail_/$store")({
  loader: ({ params }) => {
    const store = RETAIL.find((s) => s.slug === params.store);
    if (!store) throw notFound();
    return { store };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.store.name} — Retail | Pascals Tech AI Assistant` : "Unavailable | Pascals Tech AI Assistant" },
      { name: "description", content: loaderData ? `Nearby ${loaderData.store.name} branches and availability.` : "Store not found." },
      { property: "og:title", content: loaderData ? `${loaderData.store.name} — Pascals Tech AI Assistant` : "Pascals Tech AI Assistant" },
      { property: "og:description", content: "Nearby branches and availability on Pascals Tech AI Assistant." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { store } = Route.useLoaderData();
  return (
    <AppShell topic={`Retail: ${store.name}`.slice(0, 40)}>
      <StoreDetail store={store} withDiets={false} />
    </AppShell>
  );
}
