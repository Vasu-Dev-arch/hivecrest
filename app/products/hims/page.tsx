import { ProductPage, productMetadata } from "@/components/product-page";
import { hims } from "@/content/products";

export const metadata = productMetadata(hims);

export default function Page() {
  return <ProductPage product={hims} />;
}
