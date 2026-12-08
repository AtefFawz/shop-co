/** The SHOP.CO wordmark. Static text: the header is on every page, so it must not animate. */
export default function BrandWordmark({ size = 26 }: { size?: number }) {
  return (
    <span
      dir="ltr"
      className="inline-block font-black leading-none tracking-[-0.07em] text-primary select-none"
      style={{ fontSize: size }}
    >
      SHOP.CO
    </span>
  );
}
