import { Metadata } from "next";
import BookPage from "@/components/book/BookPage";
import { getSchedulingUrl } from "@/lib/calendly";
import { createMetadata } from "@/utils/metadata";

const baseMetadata: Metadata = {
  title: "Book a Meeting - biztal box",
  description: "Schedule a meeting with the biztalbox team at a time that suits you.",
};

export const metadata = createMetadata(baseMetadata, "/book");

// Read env variables at request time; the Calendly response is cached for an hour.
export const dynamic = "force-dynamic";

export default async function Page() {
  return <BookPage url={await getSchedulingUrl()} />;
}
