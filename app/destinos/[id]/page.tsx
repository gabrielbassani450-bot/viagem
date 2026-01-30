import { destinos } from "@/app/data/destinos";
import Layout from "@/app/components/Layout";
import Link from "next/link";
import styles from "@/app/styles/DetalheDestino.module.css";

export async function generateStaticParams() {
  return destinos.map((d) => ({ id: d.id.toString() }));
}

export default async function DetalheDestino({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const destino = destinos.find((d) => d.id === parseInt(id));

  if (!destino) {
    return (
      <Layout>
        <div className={styles.notFound}>
          <h1>Destino não encontrado</h1>
          <Link href="/destinos" className={styles.backLink}>Voltar</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className={styles.container}>
        <Link href="/destinos" className={styles.backLink}>← Voltar</Link>
        <div className={styles.content}>
          <div className={styles.imageSection}>
            <img src={destino.imagem} alt={destino.nome} className={styles.image} />
          </div>
          <div className={styles.infoSection}>
            <h1 className={styles.title}>{destino.nome}</h1>
            <div className={styles.meta}>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>📍 Localização:</span>
                <span className={styles.metaValue}>{destino.localizacao}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>💰 Preço:</span>
                <span className={styles.metaValue}>{destino.preco}</span>
              </div>
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>🗓️ Melhor época:</span>
                <span className={styles.metaValue}>{destino.melhorEpoca}</span>
              </div>
            </div>
            <div className={styles.description}>
              <h2>Sobre o destino</h2>
              <p>{destino.descricao}</p>
            </div>
            <button className={styles.button}>Montar Pacote</button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
