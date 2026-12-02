import styles from './QRElement.module.scss'

const QRElement = () => {

    return (
        <div className={styles.qrBlock}>
            <div className={styles.qrTitle}>
                <h4>QR-код</h4>
                <span>Не сгенерирован</span>
            </div>
            <div className={styles.qrBackground}>
                <div className={styles.qrPlaceholder}>
                    <h4>QR-код</h4>
                    <p>Нажмите «Сгенерировать QR-код», чтобы получить визуальное представление ссылки.</p>
                </div>
            </div>
        </div>
    )
}

export default QRElement