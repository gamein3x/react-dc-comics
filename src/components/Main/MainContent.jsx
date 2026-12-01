import comics from '../../assets/comics-content/comics';
import ComicCard from "./ComicCard";
import styles from "./MainContent.module.css";

const comicsList = comics.map((comic) => (
    <ComicCard
        key={comic.id}
        title={comic.title}
        thumb={comic.thumb}
        price={comic.price}
    />
));

export default function MainContent() {
    return (
        <section className={styles.content}>
            <div className="container">
                <h2 className={styles.label}>Comics</h2>
                <div className={styles.grid}>{comicsList}</div>
            </div>
        </section>
    );
}
