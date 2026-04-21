import type { Metadata } from "next";
import { StubPage } from "@/components/layout/StubPage";
import { mpvpStub } from "@/content/sr/stubs";

export const metadata: Metadata = {
  title: mpvpStub.meta.title,
  description: mpvpStub.meta.description,
};

export default function MpvpPage() {
  return <StubPage stub={mpvpStub} />;
}
