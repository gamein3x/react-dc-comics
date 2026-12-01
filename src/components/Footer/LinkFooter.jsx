import logoBg from '../../assets/img/dc-logo-bg.png';
import styles from "./LinkFooter.module.css";

export default function LinkFooter() {
    const linkImgBg = <img src={logoBg} alt="DC logo background" className={styles.logoBg} />
    console.log('aaa');
    return (
        <div className={styles.linkFooter}>
            <div className={`container ${styles.inner}`}>
                <div>{linkImgBg}</div>
            </div>
        </div>
    );
}
