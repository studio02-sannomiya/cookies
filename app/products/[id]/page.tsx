import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById } from "@/app/_libs/products";
import { RecentlyViewedTracker } from "@/app/_components/RecentlyViewedTracker/RecentlyViewedTracker";
import { RecentlyViewedList } from "@/app/_components/RecentlyViewedList/RecentlyViewedList";
import Image from "next/image";

type Props = {
  params: Promise<{ id: string }>; // ★ Promise
};

export default async function ProductPage({ params }: Props) {
  const { id } = await params; // ★ await
  const product = getProductById(id);

  if (!product) notFound();

  return (
    <div>
      <RecentlyViewedTracker id={product.id} />

      <p>
        <Link href="/products">← 商品一覧へ</Link>
      </p>


      <Image src={product.src} alt={product.alt} width={300} height={300}/>
      <h1>{product.name}</h1>
      <p>価格：¥{product.price.toLocaleString()}</p>
      <p>{product.description}</p>

      <RecentlyViewedList currentId={product.id} />
    </div>
  );
}
