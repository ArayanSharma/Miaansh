import FounderProfile from "@/shared/components/FounderProfile";
import FounderMessageSection from "./FounderMessageSection";

export default function FounderSection({ content }) {
  return (
    <>
      <FounderProfile content={content} variant="light" />
      <FounderMessageSection quote={content.quote} />
    </>
  );
}
