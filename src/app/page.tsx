import Image from "next/image";
import styles from "./page.module.css";
import { calculateCartSubtotal, formatCurrency } from "@/lib/pricing";

const sampleSubtotal = calculateCartSubtotal([
  { sku: "notebook", name: "Notebook", unitPrice: 1200, quantity: 2 },
  { sku: "pen", name: "Pen", unitPrice: 250, quantity: 3 }
]);

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className={styles.intro}>
          <h1>Intentional repro fixture for sandboxed agent triage.</h1>
          <p>
            This app contains two known bugs. The sample cart currently totals{" "}
            <strong>{formatCurrency(sampleSubtotal)}</strong>, but the expected
            total is <strong>$31.50</strong>.
          </p>
        </div>
        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className={styles.logo}
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className={styles.secondary}
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
