import Link from "next/link";
import styles from "@/app/styles/Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>✈️ Portal de Viagens</Link>
        <nav className={styles.nav}>
          <Link href="/" className={styles.link}>Início</Link>
          <Link href="/destinos" className={styles.link}>Destinos</Link>
        </nav>
      </div>
    </header>
  );
}
