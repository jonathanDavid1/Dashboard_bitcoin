export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-btc-gold font-bold text-btc-dark">
        ₿
      </div>
      {!compact && (
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-bold text-btc-gold">Jonathan</span>
          <span className="text-xs text-btc-muted">Dev</span>
        </div>
      )}
    </div>
  );
}
