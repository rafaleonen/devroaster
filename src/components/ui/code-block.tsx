import "server-only";

import { cacheLife } from "next/cache";
import type { ComponentProps } from "react";
import { type BundledLanguage, codeToHtml } from "shiki";
import { tv } from "tailwind-variants";

export const codeBlockVariants = tv({
  slots: {
    root: "flex flex-col overflow-hidden border border-border-primary bg-bg-input font-mono",
    header: "flex h-10 items-center gap-3 border-b border-border-primary px-4",
    dot: "size-2.5 rounded-full",
    fileName: "ml-auto text-xs text-text-tertiary",
    body: "flex",
    lineNumbers: [
      "flex shrink-0 flex-col items-end border-r border-border-primary bg-bg-surface px-2.5 py-[9px]",
      "text-[13px] leading-[23px] text-text-tertiary select-none",
    ],
    code: [
      "min-w-0 flex-1 overflow-x-auto px-3 py-[9px] text-[13px] leading-[23px]",
      "[&_pre]:bg-transparent! [&_pre]:font-mono [&_code]:font-mono",
    ],
  },
});

const { root, header, dot, fileName: fileNameSlot, body, lineNumbers, code: codeSlot } = codeBlockVariants();

/**
 * Highlighting is deterministic for a given (code, lang) pair, so the result is cached.
 * This also keeps shiki's internal `Date.now()` calls out of the prerender (required with `cacheComponents`).
 */
async function highlight(code: string, lang: BundledLanguage) {
  "use cache";
  cacheLife("max");

  return codeToHtml(code, { lang, theme: "vesper" });
}

export type CodeBlockProps = Omit<ComponentProps<"div">, "children"> & {
  code: string;
  lang: BundledLanguage;
  fileName?: string;
  showLineNumbers?: boolean;
};

/**
 * Server Component: highlights `code` with shiki (vesper theme) at render time,
 * so no highlighting code is shipped to the browser.
 */
export async function CodeBlock({
  code,
  lang,
  fileName,
  showLineNumbers = true,
  className,
  ...props
}: CodeBlockProps) {
  const trimmedCode = code.replace(/\n$/, "");
  const html = await highlight(trimmedCode, lang);
  const lineCount = trimmedCode.split("\n").length;

  return (
    <div className={root({ className })} {...props}>
      <div className={header()}>
        <span aria-hidden className={dot({ className: "bg-accent-red" })} />
        <span aria-hidden className={dot({ className: "bg-accent-amber" })} />
        <span aria-hidden className={dot({ className: "bg-accent-green" })} />
        {fileName && <span className={fileNameSlot()}>{fileName}</span>}
      </div>
      <div className={body()}>
        {showLineNumbers && (
          <div aria-hidden className={lineNumbers()}>
            {Array.from({ length: lineCount }, (_, index) => (
              <span key={index}>{index + 1}</span>
            ))}
          </div>
        )}
        {/* shiki escapes the code it highlights, so this HTML is safe to inject. */}
        <div className={codeSlot()} dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </div>
  );
}
