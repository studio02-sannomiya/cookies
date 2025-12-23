import Link from "next/link";
import Image from "next/image";
import { cookies } from "next/headers";
import { getProductsByIds } from "@/app/_libs/products";
import styles from "./RecentlyViewdList.module.css"

function parseIds(raw?: string): string[] {
  if (!raw) return [];
  try {
    const decoded = decodeURIComponent(raw);
    const ids = JSON.parse(decoded);
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

export async function RecentlyViewedList({ currentId }: { currentId: string }) {
  const store = await cookies();
  const raw = store.get("recently_viewed")?.value;

  const ids = parseIds(raw).filter((id) => id !== currentId);
  const products = getProductsByIds(ids);

  return (
    <section style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid #ddd" }}>
      <h2 style={{ fontSize: 18, fontWeight: 700 }}>最近見た商品</h2>

      {products.length === 0 ? (
        <p style={{ opacity: 0.7 }}>まだ履歴がありません</p>
      ) : (
        <ul className={styles.list}>
          {products.map((p) => (
            <li
              key={p.id}
              style={{ display: "flex", alignItems: "center", gap: 12 }}
            >
              <Link href={`/products/${p.id}`} style={{ fontWeight: 700 }}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={64}
                  height={64}
                  style={{ borderRadius: 8, objectFit: "cover" }}
                />

                <span>

                  {p.name}

                  <span style={{ fontSize: 12, opacity: 0.7 }}>
                    ¥{p.price.toLocaleString()}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
