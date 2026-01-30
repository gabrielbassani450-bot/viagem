import { destinos } from "@/app/data/destinos";
import CardDestino from "@/app/components/CardDestino";
import Layout from "@/app/components/Layout";
import styles from "@/app/styles/Destinos.module.css";

export default function DestinosPage() {
  return (
    <Layout>
      <div className={styles.container}>
        <h1 className={styles.title}>Nossos Destinos</h1>
        <div className={styles.grid}>
          {destinos.map((destino) => (
            <CardDestino key={destino.id} destino={destino} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
