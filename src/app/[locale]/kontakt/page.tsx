import type { Metadata } from "next";
import { StubPage } from "@/components/layout/StubPage";
import { kontaktStub } from "@/content/sr/stubs";

export const metadata: Metadata = {
  title: kontaktStub.meta.title,
  description: kontaktStub.meta.description,
};

export default function KontaktPage() {
  return <StubPage stub={kontaktStub} />;
}
