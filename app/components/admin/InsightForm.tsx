import { Form } from "react-router";

export function InsightForm({
  error,
  defaults,
}: {
  error?: string;
  defaults?: {
    titleEn?: string;
    titleAr?: string | null;
    excerptEn?: string | null;
    excerptAr?: string | null;
    contentEn?: string;
    contentAr?: string | null;
    slug?: string;
    published?: boolean;
  };
}) {
  return (
    <Form method="post" className="mt-8 max-w-3xl space-y-4">
      <input type="hidden" name="intent" value="save" />
      <Field label="Title (EN)" name="titleEn" defaultValue={defaults?.titleEn} required />
      <Field label="Title (AR)" name="titleAr" defaultValue={defaults?.titleAr ?? ""} />
      <Field label="Slug" name="slug" defaultValue={defaults?.slug} />
      <Field
        label="Excerpt (EN)"
        name="excerptEn"
        defaultValue={defaults?.excerptEn ?? ""}
      />
      <Field
        label="Excerpt (AR)"
        name="excerptAr"
        defaultValue={defaults?.excerptAr ?? ""}
      />
      <label className="block">
        <span className="text-xs tracking-[0.16em] text-ink/50 uppercase">
          Content HTML (EN)
        </span>
        <textarea
          name="contentEn"
          required
          rows={12}
          defaultValue={defaults?.contentEn}
          className="mt-2 w-full rounded-sm border border-border bg-white px-3 py-2 font-mono text-sm outline-none focus:border-gold"
        />
      </label>
      <label className="block">
        <span className="text-xs tracking-[0.16em] text-ink/50 uppercase">
          Content HTML (AR)
        </span>
        <textarea
          name="contentAr"
          rows={8}
          defaultValue={defaults?.contentAr ?? ""}
          className="mt-2 w-full rounded-sm border border-border bg-white px-3 py-2 font-mono text-sm outline-none focus:border-gold"
        />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="published"
          defaultChecked={defaults?.published}
        />
        Published
      </label>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <button
        type="submit"
        className="rounded-sm border border-ink bg-ink px-5 py-2.5 text-sm text-stone"
      >
        Save
      </button>
    </Form>
  );
}

function Field({
  label,
  name,
  defaultValue,
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs tracking-[0.16em] text-ink/50 uppercase">
        {label}
      </span>
      <input
        name={name}
        required={required}
        defaultValue={defaultValue}
        className="mt-2 w-full rounded-sm border border-border bg-white px-3 py-2 text-sm outline-none focus:border-gold"
      />
    </label>
  );
}
