import type { Metadata } from "next";
import { ResumeReader } from "@/components/resume/ResumeReader";

export const metadata: Metadata = {
  title: "Resume",
  description: "Prince Pal's resume: product design and design engineering experience across Carrier, Ambient AI, Netcore Unbxd and more. Read it online or download the PDF.",
  alternates: { canonical: "/resume" }, // tagged links (?src=…) all count as this one page
};

export default function ResumePage() {
  return (
    <>
      <h1 className="sr-only">Prince Pal, resume</h1>
      <ResumeReader />
    </>
  );
}
