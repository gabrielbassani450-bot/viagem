import Link from "next/link";
import { Destino } from "@/app/data/destinos";
import styles from "@/app/styles/CardDestino.module.css";

export default function CardDestino({ destino }: { destino: Destino }) {
  return (
    <Link href={`/destinos/${destino.id}`} className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={destino.imagem} alt={destino.nome} className={styles.image} />
        <div className={styles.overlay}></div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{destino.nome}</h3>
        <p className={styles.localizacao}>{destino.localizacao}</p>
        <p className={styles.preco}>{destino.preco}</p>
      </div>
    </Link>
  );
}
