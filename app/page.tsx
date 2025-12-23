import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      <h1>ECサイト</h1>
      <Link href="/products">
        リンク
      </Link>
    </main>
  );
}
