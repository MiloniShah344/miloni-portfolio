export default function Tag({ children, strong = false }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <li className={`rounded border px-2.5 py-1 text-xs sm:text-sm ${strong ? "border-olive bg-olive text-ivory" : "border-line bg-paper text-charcoal"}`}>
      {children}
    </li>
  );
}
