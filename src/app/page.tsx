import { Hero } from "@/components/shell/hero";
import { TopBar } from "@/components/shell/top-bar";

export default function HomePage() {
  return (
    <div className="screen">
      <TopBar />
      <main>
        <Hero />
      </main>
    </div>
  );
}
