import Link from "next/link";
import Layout from "./components/Layout";
import styles from "./styles/Home.module.css";

export default function Home() {
  return (
    <Layout>
      <div className={styles.container}>
        <section className={styles.hero}>
          <h1 className={styles.title}>Bem-vindo ao Portal de Viagens</h1>
          <p className={styles.description}>Descubra destinos incríveis pelo Brasil</p>
          <Link href="/destinos" className={styles.button}>Explorar Destinos</Link>
        </section>
        <section className={styles.highlights}>
          <h2 className={styles.sectionTitle}>Por que viajar conosco?</h2>
          <div className={styles.grid}>
            <div className={styles.feature}>
              <div className={styles.icon}>🌍</div>
              <h3>Destinos Diversos</h3>
              <p>Selecionamos os melhores destinos turísticos do Brasil</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.icon}>💰</div>
              <h3>Preços Competitivos</h3>
              <p>Ofertas especiais adaptadas ao seu orçamento</p>
            </div>
            <div className={styles.feature}>
              <div className={styles.icon}>🎯</div>
              <h3>Informações Detalhadas</h3>
              <p>Saiba tudo antes de decidir viajar</p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
