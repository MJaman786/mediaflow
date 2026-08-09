export function StatePill({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="state-pill">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}
