import { notFound } from "next/navigation";
import { Playground } from "@/components/about/Playground";

export const metadata = { title: "About + ending layouts (preview)", robots: { index: false, follow: false } };

export default function Page() {
  if (process.env.NODE_ENV === "production") notFound(); // preview only
  return <Playground />;
}
