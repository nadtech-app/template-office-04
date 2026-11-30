import CollectionView from "@/components/site/CollectionView";
import { findCollection } from "@/lib/data";

export const metadata = { title: "Tất cả sản phẩm - Template Claten" };
export default function Page() { return <CollectionView c={findCollection("collections/all")!} />; }
