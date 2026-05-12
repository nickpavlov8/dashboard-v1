type Props = {
  title: string;
  description?: string;
};

export default function PagePlaceholder({ title, description }: Props) {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description ? (
          <p className="mt-1 text-sm text-[var(--color-foreground-muted)]">{description}</p>
        ) : null}
      </div>

      <div className="flex min-h-[24rem] items-center justify-center rounded-xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="text-center">
          <div className="text-sm uppercase tracking-widest text-[var(--color-foreground-muted)]">
            {title}
          </div>
          <div className="mt-2 text-lg font-medium text-[var(--color-foreground)]">
            Coming soon
          </div>
        </div>
      </div>
    </div>
  );
}
