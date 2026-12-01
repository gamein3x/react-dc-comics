import facebook from '../../assets/img/footer-facebook.png';
import twitter from '../../assets/img/footer-twitter.png';
import youtube from '../../assets/img/footer-youtube.png';
import pinterest from '../../assets/img/footer-pinterest.png';
import periscope from '../../assets/img/footer-periscope.png';
import styles from "./BotFooter.module.css";

export default function BotFooter() {
    const BotSignUpBtn = <button className={styles.signUp}>SIGN-UP NOW!</button>
    const BotSocial = <div className={styles.social}>
            <div>
                <p>FOLLOW US</p>
            </div>
            <div><img src={facebook} alt="Link a Facebook" /></div>
            <div><img src={twitter} alt="Link a Twitter" /></div>
            <div><img src={youtube} alt="Link a Youtube" /></div>
            <div><img src={pinterest} alt="Link a Pinterest" /></div>
            <div><img src={periscope} alt="Link a Periscope" /></div>
    </div>;

    return (
        <div className={styles.botFooter}>
            <div className={`container ${styles.inner}`}>
                <div>{BotSignUpBtn}</div>
                <div>{BotSocial}</div>
            </div>
        </div>
    );
}
