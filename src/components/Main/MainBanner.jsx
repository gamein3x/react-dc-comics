import digitalComics from '../../assets/img/buy-comics-digital-comics.png';
import merchandise from '../../assets/img/buy-comics-merchandise.png';
import subscriptions from '../../assets/img/buy-comics-subscriptions.png';
import shopLocator from '../../assets/img/buy-comics-shop-locator.png';
import powerVisa from '../../assets/img/buy-dc-power-visa.svg';
import styles from "./MainBanner.module.css";

const bannerData = [
    { img: digitalComics, alt: "Digital comics", text: "DIGITAL COMICS" },
    { img: merchandise, alt: "Merchandise", text: "MERCHANDISE" },
    { img: subscriptions, alt: "Subscriptions", text: "SUBSCRIPTIONS" },
    { img: shopLocator, alt: "Comic shop locator", text: "COMIC SHOP LOCATOR" },
    { img: powerVisa, alt: "DC power visa", text: "DC POWER VISA" },
];

const bannerItems = bannerData.map((item) => (
    <div key={item.text} className={styles.item}>
        <img src={item.img} alt={item.alt} className={styles.icon} />
        <p className={styles.text}>{item.text}</p>
    </div>
));

export default function MainBanner() {
    return (
        <section className={styles.banner}>
            <div className={`container ${styles.list}`}>{bannerItems}</div>
        </section>
    );
}
