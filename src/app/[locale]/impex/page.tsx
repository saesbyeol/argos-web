import type { Metadata } from "next";
import { StubPage } from "@/components/layout/StubPage";
import { impexStub } from "@/content/sr/stubs";

export const metadata: Metadata = {
  title: impexStub.meta.title,
  description: impexStub.meta.description,
};

export default function ImpexPage() {
  return <StubPage stub={impexStub} />;
}
