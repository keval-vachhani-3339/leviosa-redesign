import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClinicDoodles } from "@/components/site/ClinicDoodles";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { CheckboxField, ChoiceChip, SelectField, TextField } from "@/components/ui/Field";
import { Stepper } from "@/components/ui/Stepper";
import { Tabs } from "@/components/ui/Tabs";
import { Tag } from "@/components/ui/Tag";
import { contrast } from "@/lib/contrast";
import { getDict, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/design-system">): Promise<Metadata> {
  const { lang } = await params;
  // Internal reference for the team and reviewers: reachable by URL, not linked from the site, not indexed.
  return hasLocale(lang) ? { title: getDict(lang).ds.title, robots: { index: false, follow: false } } : {};
}

// Mirrors @theme in globals.css. Usage notes say where each colour may and may not be used.
const colours = [
  { name: "brand", hex: "#4b12d9", use: "Actions, links, headings" },
  { name: "brand-strong", hex: "#370a9e", use: "Hover and pressed" },
  { name: "brand-soft", hex: "#eeeafd", use: "Tinted surfaces" },
  { name: "mint", hex: "#5ce6c4", use: "Accent fill only, with ink text" },
  { name: "mint-ink", hex: "#0a6e58", use: "Mint as text, success" },
  { name: "sky", hex: "#4aa8ff", use: "New. Reception role, fills with ink text" },
  { name: "sky-ink", hex: "#0b5cad", use: "New. Sky as text" },
  { name: "sun", hex: "#ffc247", use: "New. Patients, reminders, fills with ink text" },
  { name: "sun-ink", hex: "#8a5300", use: "New. Sun as text" },
  { name: "ink", hex: "#170b3b", use: "Body text, footer" },
  { name: "muted", hex: "#514a6e", use: "Secondary text" },
  { name: "line", hex: "#d9d3ef", use: "Borders (not text)" },
  { name: "paper", hex: "#f8f7fd", use: "Section background" },
  { name: "danger", hex: "#b3261e", use: "Errors" },
];

const typeScale = [
  { name: "Display XL", cls: "display text-[clamp(2.4rem,5.4vw,4.1rem)]", spec: "Fraunces 480, clamp 38–66px, 1.08" },
  { name: "Display L", cls: "display text-[clamp(2rem,3.6vw,3rem)]", spec: "Fraunces 480, clamp 32–48px" },
  { name: "Display M", cls: "display text-3xl", spec: "Fraunces 480, 30px" },
  { name: "Lead", cls: "text-xl", spec: "Schibsted 400, 20px, 1.6" },
  { name: "Body", cls: "text-[1.0625rem]", spec: "Schibsted 400, 17px, 1.6" },
  { name: "Small", cls: "text-sm", spec: "Schibsted 400, 14px" },
];

const spacing = [4, 8, 12, 16, 24, 32, 48, 64, 96];

export default async function DesignSystem({ params }: PageProps<"/[lang]/design-system">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDict(lang);

  return (
    <>
      <div className="bg-paper">
        <Container className="py-14 sm:py-20">
          <h1 className="display display-play anim-settle text-[clamp(2.4rem,5vw,3.75rem)] text-brand">{dict.ds.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{dict.ds.lead}</p>
          <p className="mt-2 max-w-2xl text-muted">
            Tokens live in <code className="rounded bg-white px-1.5 py-0.5 text-[0.9em] ring-1 ring-line">src/app/globals.css</code> (@theme). Components in{" "}
            <code className="rounded bg-white px-1.5 py-0.5 text-[0.9em] ring-1 ring-line">src/components/ui</code>. This page is English only: it is for developers.
          </p>
        </Container>
      </div>

      <Section labelledBy="colour-title">
        <Container>
          <h2 id="colour-title" className="display text-3xl">Colour</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Violet and mint come from the current Leviosa logo, so existing customers still recognise the brand. Sky and sun are new: one colour per audience (managers violet, reception sky, clinicians mint, patients sun), and warmth the current site lacks. Contrast is computed against white; AA needs 4.5 for text, 3 for large text and UI.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {colours.map((c) => {
              const ratio = contrast(c.hex, "#ffffff");
              return (
                <li key={c.name} className="overflow-hidden rounded-card ring-1 ring-line">
                  <div className="h-20" style={{ background: c.hex }} />
                  <div className="p-3 text-sm">
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-muted tabular-nums">{c.hex}</p>
                    <p className="mt-1 text-muted">{c.use}</p>
                    <p className="mt-2">
                      <Tag tone={ratio >= 4.5 ? "success" : "neutral"}>
                        {ratio.toFixed(1)}:1 {ratio >= 4.5 ? "AA text" : ratio >= 3 ? "AA large/UI" : "decorative"}
                      </Tag>
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="type-title" className="bg-paper">
        <Container>
          <h2 id="type-title" className="display text-3xl">Typography</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Fraunces (variable serif: weight, softness and optical size) for headings: warm and human, and it reacts to the pointer. Schibsted Grotesk for everything you read and click: a Nordic grotesk built for fast reading. Hover a display heading to see the variable axes move.
          </p>
          <ul className="mt-8 divide-y divide-line rounded-card bg-white ring-1 ring-line">
            {typeScale.map((t) => (
              <li key={t.name} className="grid gap-2 p-5 sm:grid-cols-[10rem_1fr] sm:items-baseline">
                <span className="text-sm text-muted">
                  {t.name}
                  <br />
                  {t.spec}
                </span>
                <span className={`${t.cls} ${t.cls.includes("display") ? "display-play" : ""} text-ink`}>Sjúkraskrá þín, ðæö</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section labelledBy="space-title">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="space-title" className="display text-3xl">Spacing</h2>
            <p className="mt-2 text-muted">4px base. Sections use 64 / 96, cards 24 / 40, controls 12 / 20.</p>
            <ul className="mt-6 space-y-2">
              {spacing.map((s) => (
                <li key={s} className="flex items-center gap-4 text-sm">
                  <span className="w-12 text-muted tabular-nums">{s}px</span>
                  <span className="h-3 rounded-pill bg-brand" style={{ width: s * 3 }} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display text-3xl">Radius and motion</h2>
            <ul className="mt-6 flex flex-wrap gap-4">
              <li className="grid size-24 place-items-center rounded-control bg-brand-soft text-sm">control 8</li>
              <li className="grid size-24 place-items-center rounded-card bg-brand-soft text-sm">card 20</li>
              <li className="grid h-24 w-32 place-items-center rounded-pill bg-brand-soft text-sm">pill</li>
            </ul>
            <p className="mt-6 text-muted">
              150ms for hover and press, 280ms for panels, one 2.5s load sequence on the hero. Everything collapses to the end state under prefers-reduced-motion.
            </p>
          </div>
        </Container>
      </Section>

      <Section labelledBy="doodles-title">
        <Container>
          <h2 id="doodles-title" className="display text-3xl">Clinic illustrations</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Line drawings of clinic tools in <code>ClinicDoodles</code>: inline SVG strokes, no image downloads, decorative (aria-hidden) and kept in the margins. They drift slowly; reduced motion stops them.
          </p>
          <div className="relative isolate mt-8 h-56 overflow-hidden rounded-card bg-paper ring-1 ring-line">
            <ClinicDoodles
              items={[
                { icon: "stethoscope", top: "18%", left: "4%", size: 110, tone: "text-brand" },
                { icon: "syringe", top: "20%", left: "22%", size: 100, tone: "text-sky" },
                { icon: "capsule", top: "28%", left: "38%", size: 80, tone: "text-sun" },
                { icon: "thermometer", top: "22%", left: "51%", size: 90, tone: "text-sky-ink" },
                { icon: "clipboard", top: "22%", left: "63%", size: 90, tone: "text-brand" },
                { icon: "plaster", top: "28%", left: "75%", size: 80, tone: "text-sun-ink" },
                { icon: "pulse", top: "24%", left: "86%", size: 110, tone: "text-mint-ink" },
              ]}
            />
          </div>
        </Container>
      </Section>

      <Section labelledBy="components-title" className="bg-paper">
        <Container>
          <h2 id="components-title" className="display text-3xl">Components</h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-card bg-white p-6 ring-1 ring-line">
              <h3 className="font-semibold">Button</h3>
              <p className="text-sm text-muted">Primary, secondary, ghost, disabled. Tab to see focus.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button>Bóka kynningu</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button disabled>Disabled</Button>
              </div>
              <div className="on-dark mt-4 flex flex-wrap gap-3 rounded-control bg-brand p-4">
                <Button variant="inverse">Inverse on brand</Button>
              </div>
            </div>

            <div className="rounded-card bg-white p-6 ring-1 ring-line">
              <h3 className="font-semibold">Tag and Alert</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                <Tag>Neutral</Tag>
                <Tag tone="brand">Brand</Tag>
                <Tag tone="success">Innritaður</Tag>
                <Tag tone="notice">{dict.common.illustrative}</Tag>
              </div>
              <div className="mt-4 grid gap-3">
                <Alert tone="danger" title="Beiðnin fór ekki í gegn">Reyndu aftur.</Alert>
                <Alert tone="success" title="Beiðnin er móttekin" />
              </div>
            </div>

            <div className="rounded-card bg-white p-6 ring-1 ring-line">
              <h3 className="font-semibold">Fields</h3>
              <div className="mt-4 grid gap-5">
                <TextField id="ds-text" label="Heiti stofu" hint="Hint text" />
                <TextField id="ds-error" label="Netfang" defaultValue="nafn@" error="Sláðu inn gilt netfang." />
                <SelectField id="ds-select" label="Tegund stofu" placeholder="Veldu" options={["Læknastofa", "Sálfræðistofa"]} />
                <div className="flex flex-wrap gap-2">
                  <ChoiceChip label="Dagatal" defaultChecked />
                  <ChoiceChip label="Reikningagerð" />
                </div>
                <CheckboxField id="ds-check" label="Ég samþykki" />
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="rounded-card bg-white p-6 ring-1 ring-line">
                <h3 className="font-semibold">Stepper</h3>
                <div className="mt-4">
                  <Stepper steps={["Stofan", "Áhugasvið", "Tengiliður"]} current={1} label="Example" />
                </div>
              </div>
              <div className="rounded-card bg-white p-6 ring-1 ring-line">
                <h3 className="font-semibold">Tabs</h3>
                <p className="text-sm text-muted">Arrow keys, Home and End move between tabs.</p>
                <Tabs
                  className="mt-4"
                  label="Example tabs"
                  items={[
                    { id: "a", label: "Móttaka", content: <p>Panel one</p> },
                    { id: "b", label: "Læknar", content: <p>Panel two</p> },
                    { id: "c", label: "Stjórnendur", content: <p>Panel three</p> },
                  ]}
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
