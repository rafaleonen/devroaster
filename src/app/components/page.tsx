import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Badge, type BadgeProps, badgeVariants } from "@/components/ui/badge";
import {
  Button,
  type ButtonProps,
  buttonVariants,
} from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/code-block";
import {
  DiffLine,
  type DiffLineProps,
  diffLineVariants,
} from "@/components/ui/diff-line";
import { Toggle } from "@/components/ui/toggle";

export const metadata: Metadata = {
  title: "Components | DevRoaster",
};

const buttonVariantNames = Object.keys(
  buttonVariants.variants.variant,
) as NonNullable<ButtonProps["variant"]>[];
const badgeVariantNames = Object.keys(
  badgeVariants.variants.variant,
) as NonNullable<BadgeProps["variant"]>[];
const badgeSizeNames = Object.keys(badgeVariants.variants.size) as NonNullable<
  BadgeProps["size"]
>[];
const diffLineVariantNames = Object.keys(
  diffLineVariants.variants.variant,
) as NonNullable<DiffLineProps["variant"]>[];

// Kept in a constant: a literal "//" in JSX would be read as a comment.
const commentSlashes = "//";

const sampleCode = `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  return total;
}`;

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-6 border border-border-primary p-6">
      <header className="flex flex-col gap-1">
        <h2 className="flex gap-2 text-sm font-bold">
          <span className="text-accent-green">{commentSlashes}</span>
          <span className="text-text-primary">{title}</span>
        </h2>
        <p className="text-xs text-text-secondary">{description}</p>
      </header>
      {children}
    </section>
  );
}

function Showcase({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs text-text-tertiary">{label}</span>
      <div className="flex flex-wrap items-center gap-6">{children}</div>
    </div>
  );
}

// Next.js requires pages to use a default export.
export default function ComponentsPage() {
  return (
    <main className="min-h-screen bg-bg-page font-mono text-text-primary">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-16">
        <header className="flex flex-col gap-2">
          <h1 className="flex gap-2 text-2xl font-bold">
            <span className="text-accent-green">{commentSlashes}</span>
            component_library
          </h1>
          <p className="text-sm text-text-secondary">
            Every component in src/components/ui, shown with all its variants.
          </p>
        </header>

        <Section title="button" description="src/components/ui/button.tsx">
          {buttonVariantNames.map((variant) => (
            <Showcase key={variant} label={`variant="${variant}"`}>
              <Button variant={variant}>{`$ ${variant}_button`}</Button>
              <Button variant={variant} disabled>
                $ disabled
              </Button>
            </Showcase>
          ))}
        </Section>

        <Section
          title="toggle"
          description="src/components/ui/toggle.tsx · base-ui Switch"
        >
          <Showcase label="checked / unchecked / disabled">
            <Toggle defaultChecked>roast mode</Toggle>
            <Toggle>roast mode</Toggle>
            <Toggle disabled>roast mode</Toggle>
          </Showcase>
        </Section>

        <Section title="badge" description="src/components/ui/badge.tsx">
          {badgeSizeNames.map((size) => (
            <Showcase key={size} label={`size="${size}"`}>
              {badgeVariantNames.map((variant) => (
                <Badge key={variant} variant={variant} size={size}>
                  {variant}
                </Badge>
              ))}
            </Showcase>
          ))}
        </Section>

        <Section
          title="card"
          description="src/components/ui/card.tsx · Card, CardHeader, CardTitle, CardDescription"
        >
          <Showcase label="composed with Badge">
            <Card className="w-120">
              <CardHeader>
                <Badge variant="critical">critical</Badge>
              </CardHeader>
              <CardTitle>using var instead of const/let</CardTitle>
              <CardDescription>
                the var keyword is function-scoped rather than block-scoped,
                which can lead to unexpected behavior and bugs. modern
                javascript uses const for immutable bindings and let for mutable
                ones.
              </CardDescription>
            </Card>
          </Showcase>
        </Section>

        <Section
          title="code_block"
          description="src/components/ui/code-block.tsx · shiki (vesper) · server component"
        >
          <Showcase label='lang="javascript" fileName="calculate.js"'>
            <CodeBlock
              className="w-140"
              code={sampleCode}
              lang="javascript"
              fileName="calculate.js"
            />
          </Showcase>
          <Showcase label="showLineNumbers={false}">
            <CodeBlock
              className="w-140"
              code="const total = items.reduce((sum, item) => sum + item.price, 0);"
              lang="javascript"
              showLineNumbers={false}
            />
          </Showcase>
        </Section>

        <Section
          title="diff_line"
          description="src/components/ui/diff-line.tsx"
        >
          <Showcase
            label={diffLineVariantNames
              .map((variant) => `variant="${variant}"`)
              .join(" / ")}
          >
            <div className="flex w-140 flex-col">
              <DiffLine variant="removed">var total = 0;</DiffLine>
              <DiffLine variant="added">const total = 0;</DiffLine>
              <DiffLine variant="context">
                {"for (let i = 0; i < items.length; i++) {"}
              </DiffLine>
            </div>
          </Showcase>
        </Section>
      </div>
    </main>
  );
}
