import { useState } from 'react';
import { AlertCircle, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, Badge, Card, Rating, StatusIndicator } from '@/components/ui/display';
import { Alert, ConfirmationDialog, EmptyState, Skeleton, Spinner } from '@/components/ui/feedback';
import { Checkbox, FormField, Input, Radio, Select, Switch, Textarea } from '@/components/ui/form-controls';
import { Pagination, Tooltip } from '@/components/ui/navigation';

export function DesignSystemPage() {
  const [darkContent, setDarkContent] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6">
      <header>
        <p className="text-sm font-semibold uppercase tracking-widest text-secondary">Development reference</p>
        <h1 className="mt-2 text-4xl font-bold text-primary">SERVE HUB Design System</h1>
      </header>

      <section aria-labelledby="colors-heading" className="space-y-4">
        <h2 id="colors-heading" className="text-2xl font-semibold text-primary">Color palette</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {[['Primary', 'bg-primary'], ['Secondary', 'bg-secondary'], ['Accent', 'bg-accent'], ['Background', 'bg-background'], ['Surface', 'bg-card'], ['Border', 'bg-border']].map(([label, color]) => <div key={label}><div className={`h-20 rounded-lg border border-border ${color}`} /><p className="mt-2 text-sm">{label}</p></div>)}
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="typography-heading">
        <h2 id="typography-heading" className="text-2xl font-semibold text-primary">Typography</h2>
        <div className="space-y-3 rounded-lg border border-border bg-card p-6">
          <h1 className="text-4xl font-bold">Display heading</h1>
          <h2 className="text-2xl font-semibold">Section heading</h2>
          <p className="text-base">Body text with Sinhala, தமிழ் and English support.</p>
          <p className="text-sm text-foreground-secondary">Small and secondary text</p>
          <p className="text-xs uppercase tracking-wide">Caption</p>
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="buttons-heading">
        <h2 id="buttons-heading" className="text-2xl font-semibold text-primary">Buttons</h2>
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button><Button variant="secondary">Secondary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button><Button variant="destructive">Destructive</Button><Button isLoading>Loading</Button>
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="forms-heading">
        <h2 id="forms-heading" className="text-2xl font-semibold text-primary">Form controls</h2>
        <Card className="grid gap-5 p-6 md:grid-cols-2">
          <FormField label="Text input" htmlFor="showcase-text" description="Helper text"><Input id="showcase-text" placeholder="Enter text" /></FormField>
          <FormField label="Search" htmlFor="showcase-search"><div className="relative"><Search className="absolute left-3 top-3 h-5 w-5 text-foreground-secondary" /><Input id="showcase-search" className="pl-10" placeholder="Search" /></div></FormField>
          <FormField label="Select" htmlFor="showcase-select"><Select id="showcase-select"><option>Choose an option</option></Select></FormField>
          <FormField label="Textarea" htmlFor="showcase-textarea"><Textarea id="showcase-textarea" placeholder="Enter details" /></FormField>
          <label className="flex items-center gap-2 text-sm"><Checkbox /> Checkbox</label>
          <label className="flex items-center gap-2 text-sm"><Radio name="showcase" /> Radio</label>
          <div className="flex items-center gap-3 text-sm"><Switch checked={darkContent} onCheckedChange={setDarkContent} label="Show alternate content" />Switch</div>
        </Card>
      </section>

      <section className="space-y-4" aria-labelledby="display-heading">
        <h2 id="display-heading" className="text-2xl font-semibold text-primary">Display components</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="p-5"><div className="flex items-center gap-3"><Avatar name="Nimal Perera" /><div><p className="font-semibold">Nimal Perera</p><Rating value={4} /></div></div></Card>
          <Card className="space-y-3 p-5"><Badge>Verified</Badge><StatusIndicator status="active" /><p className="text-sm">Card surface</p></Card>
          <Card className="p-5"><Tooltip label="More information"><button type="button" className="grid h-11 w-11 place-items-center rounded-md border border-border" aria-label="Information"><AlertCircle className="h-5 w-5" /></button></Tooltip></Card>
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="feedback-heading">
        <h2 id="feedback-heading" className="text-2xl font-semibold text-primary">Feedback</h2>
        <Alert tone="success" title="Saved">The update was successful.</Alert>
        <Alert tone="danger" title="Error">A request could not be completed.</Alert>
        <div className="grid gap-4 md:grid-cols-2"><EmptyState title="No results" description="Try a different search or location." /><div className="space-y-3"><Skeleton className="h-16 w-full" /><Skeleton className="h-16 w-3/4" /><Spinner label="Loading providers" /></div></div>
        <Button variant="destructive" onClick={() => setDialogOpen(true)}>Open confirmation dialog</Button>
        <ConfirmationDialog open={dialogOpen} title="Remove item?" description="This action cannot be undone." confirmLabel="Remove" destructive onConfirm={() => setDialogOpen(false)} onClose={() => setDialogOpen(false)} />
        <Pagination page={2} totalPages={5} onPageChange={() => undefined} />
      </section>
    </main>
  );
}
