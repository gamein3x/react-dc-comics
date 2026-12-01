import logoBg from '../../assets/img/dc-logo-bg.png';
import styles from "./LinkFooter.module.css";

export default function LinkFooter() {
    const linkHead0 = <h6>Titolo lista</h6>;
    const linkImgBg = <img src={logoBg} alt="DC logo background" className={styles.logoBg} />
    const linkList0 = <>
    <ul>
        <li>text</li>
        <li>text</li>
        <li>text</li>
        <li>text</li>
        <li>text</li>
    </ul>
    </>;
    const linkBox = <>
        <div>{linkHead0}</div>
        <div>{linkList0}</div>
    </>;
    console.log('aaa');
    return (
        <div className={styles.linkFooter}>
            <div className={`container ${styles.inner}`}>
                <div className={styles.linkBox}>{linkBox}</div>
                <div>{linkImgBg}</div>
            </div>
        </div>
    );
}
