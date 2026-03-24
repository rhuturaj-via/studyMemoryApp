export default function DeckCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-[24px] bg-white/14 p-4 backdrop-blur-sm ring-1 ring-white/20">
      <div className="flex items-center gap-2 text-white/80">
        <Icon className="h-4 w-4" />
        <span className="text-sm font-medium">{label}</span>
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight">{value}</p>
    </div>
  );
}
