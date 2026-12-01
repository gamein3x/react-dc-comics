import { useState } from "react";
import styles from "./ComicCard.module.css";

export default function ComicCard({ title, thumb, price }) {
    // Se la copertina non si carica resta visibile il logo di sfondo
    const [thumbError, setThumbError] = useState(false);

    return (
        <article className={styles.card}>
            <div className={styles.cover}>
                {!thumbError && (
                    <img
                        src={thumb}
                        alt={`Cover of ${title}`}
                        loading="lazy"
                        onError={() => setThumbError(true)}
                    />
                )}
            </div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.price}>{price}</p>
        </article>
    );
}
