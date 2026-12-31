import { ProductPage, productMetadata } from "@/components/product-page";
import { serviceDesk } from "@/content/products";

export const metadata = productMetadata(serviceDesk);

export default function Page() {
  return <ProductPage product={serviceDesk} />;
}
