import Link from "next/link";
import { PRODUCTS } from "@/app/_libs/products";
import styles from "./page.module.css";
import Image from "next/image";

export default function ProductsPage() {
    return (
        <div>
            <h1>商品一覧</h1>

            <ul className={styles.list}>
                {PRODUCTS.map((p) => (
                    <li key={p.id} className={styles.listItem}>
                        <Link href={`/products/${p.id}`}>
                            <Image src={p.src} alt={p.alt} width={200} height={200} />
                            <span>{p.name}（¥{p.price.toLocaleString()}）</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}
