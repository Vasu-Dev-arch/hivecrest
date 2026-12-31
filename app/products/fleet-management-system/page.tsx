import { ProductPage, productMetadata } from "@/components/product-page";
import { fleetManagementSystem } from "@/content/products";

export const metadata = productMetadata(fleetManagementSystem);

export default function Page() {
  return <ProductPage product={fleetManagementSystem} />;
}
