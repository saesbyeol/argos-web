import type { Metadata } from "next";
import { StubPage } from "@/components/layout/StubPage";
import { horecaStub } from "@/content/sr/stubs";

export const metadata: Metadata = {
  title: horecaStub.meta.title,
  description: horecaStub.meta.description,
};

export default function HorecaPage() {
  return <StubPage stub={horecaStub} />;
}
