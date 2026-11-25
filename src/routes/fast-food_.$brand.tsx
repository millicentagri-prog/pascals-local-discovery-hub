import { createFileRoute, notFound } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { StoreDetail } from "@/components/StoreDetail";
import { FAST_FOOD } from "@/lib/stores";

export const Route = createFileRoute("/fast-food_/$brand")({
  loader: ({ params }) => {
    const store = FAST_FOOD.find((s) => s.slug === params.brand);
    if (!store) throw notFound();
    return { store };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.store.name} — Fast Food | Pascals Tech` : "Unavailable | Pascals Tech" },
      { name: "description", content: loaderData ? `Nearby ${loaderData.store.name} branches and availability.` : "Store not found." },
      { property: "og:title", content: loaderData ? `${loaderData.store.name} — Pascals Tech` : "Pascals Tech" },
      { property: "og:description", content: "Nearby branches and availability on Pascals Tech." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const { store } = Route.useLoaderData();
  return (
    <AppShell topic={`Fast Food: ${store.name}`.slice(0, 40)}>
      <StoreDetail store={store} withDiets={true} />
    </AppShell>
  );
}
