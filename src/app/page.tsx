import { redirect } from "next/navigation";

// TODO(locale): switch to Accept-Language negotiation when /en/ ships (session 3).
export default function Root() {
  redirect("/sr");
}
