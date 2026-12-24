import { readFileSync } from "node:fs";
import { join } from "node:path";
import Script from "next/script";
import StampBook from "./stamp-book";

const html = readFileSync(join(process.cwd(), "index.html"), "utf8");
const body = html.split("<body>")[1]?.split("</body>")[0];
if (!body) throw new Error("Could not read the Cuycard game markup.");

export default function Home() {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: body }} />
      <StampBook />
      <Script src="/script.js" strategy="afterInteractive" />
    </>
  );
}
