import { Suspense } from "react";
import { BuscaResults } from "@/components/home/BuscaResults";

export default function BuscaPage() {
  return (
    <Suspense fallback={null}>
      <BuscaResults />
    </Suspense>
  );
}
