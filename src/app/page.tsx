import HomeClient from "./HomeClient";
import { fetchEvoStats } from "@/lib/evomap";

export default async function Page() {
  const initialStats = await fetchEvoStats();
  return <HomeClient initialStats={initialStats} />;
}
