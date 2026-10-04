import {
  formatPrice,
  packCount,
  packPay,
  packUnit,
  shopShowPrice,
  type PricedItem,
} from "../../lib/pack-price";

type ProductPriceProps = {
  item: PricedItem;
  size?: "sm" | "md" | "lg";
  variant?: "shop" | "cart";
};

export default function ProductPrice({
  item,
  size = "md",
  variant = "shop",
}: ProductPriceProps) {
  const pay = packPay(item);
  const qty = packCount(item);
  const unit = qty ? packUnit(pay, qty) : pay;
  const main = variant === "cart" ? pay : shopShowPrice(item);
  const mainClass =
    size === "lg" ? "text-2xl" : size === "sm" ? "text-xs sm:text-sm" : "text-sm";
  const strikeClass =
    size === "sm" ? "text-[10px] sm:text-xs" : size === "lg" ? "text-base" : "text-xs";
  const subClass = size === "lg" ? "text-sm" : "text-[10px] sm:text-xs";

  return (
    <div>
      <p className={`${mainClass} font-bold text-zirah-ink`}>
        {item.onSale && item.salePrice ? (
          <>
            <span className="text-zirah-black">{formatPrice(main)}</span>{" "}
            <span className={`${strikeClass} font-medium text-zirah-graphite line-through`}>
              {formatPrice(item.price)}
            </span>
          </>
        ) : (
          formatPrice(main)
        )}
      </p>
      {qty > 0 ? (
        <p className={`mt-0.5 font-semibold text-zirah-black ${subClass}`}>
          {formatPrice(unit)} × {qty}
        </p>
      ) : null}
      {variant === "shop" && size === "lg" && item.packDisplay === "unit" ? (
        <p className="mt-1 text-xs text-zirah-graphite">
          Pack of {qty} · {formatPrice(pay)}
        </p>
      ) : null}
    </div>
  );
}
