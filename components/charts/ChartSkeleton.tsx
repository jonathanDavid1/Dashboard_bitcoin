export function ChartSkeleton() {
  return (
    <div className="flex h-[250px] md:h-[400px] items-center justify-center rounded-xl border border-btc-border bg-btc-card animate-pulse">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 rounded-full bg-btc-border" />
        <p className="text-sm text-btc-muted">Cargando gráfica...</p>
      </div>
    </div>
  );
}
