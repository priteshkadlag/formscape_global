// The five guiding principles, with the slanted lime mark from the logo.
export default function Principles({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-10 gap-y-4 border-y border-slate/15 py-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-lg font-semibold leading-snug">
          <span aria-hidden="true" className="mt-1.5 h-2.5 w-4 shrink-0 -skew-y-[26deg] bg-lime" />
          {item}
        </li>
      ))}
    </ul>
  );
}
