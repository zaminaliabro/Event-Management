export default function PageHeader({ title, children }) {
  return (
    <header className="mb-8">
      <h1 className="text-2xl md:text-3xl font-display text-cream mb-2">
        {title}
      </h1>
      {children && <p className="text-muted max-w-xl text-sm">{children}</p>}
    </header>
  );
}
