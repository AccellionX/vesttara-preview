import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col gap-3 px-4 py-16 text-center">
      <h1 className="text-xl font-semibold text-navy">Page not found</h1>
      <p className="text-sm text-slate-600">
        That route is not part of this preview. Return to the marketplace to
        continue.
      </p>
      <Link
        href="/allocator/marketplace"
        className="text-sm font-medium text-teal underline-offset-2 hover:underline"
      >
        Go to marketplace
      </Link>
    </div>
  );
}
