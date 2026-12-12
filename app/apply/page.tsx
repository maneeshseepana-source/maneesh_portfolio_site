import { permanentRedirect } from "next/navigation";

export default function LegacyApplyRedirect() {
  permanentRedirect("/book-a-call");
}
