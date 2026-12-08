export function Banner() {
  return (
    <div
      role="status"
      className="w-full shrink-0 bg-navy px-4 py-2 text-center text-xs leading-relaxed text-white sm:text-sm"
      style={{ ["--banner-height" as string]: "auto" }}
    >
      Preview — synthetic data — illustrative terms — not an offer of securities
      or investment advice
    </div>
  );
}
