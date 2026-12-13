import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="fixed right-5 bottom-5 z-40 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#d8c0a2] bg-[#7c2d12] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#d9530f]"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
