import styles from './QuestionTab.module.scss'

const QuestionTab = ( question ) => {

    return (
        <div className={styles.tab}>
            <div className={styles.tabInfo}>
                <p className={styles.tabTitle}>Вопрос 1</p>
                <p className={styles.tabType}>Одиночный выбор</p>
            </div>
            <span className={styles.tabPoints}>2 балла</span>
        </div>
    )
}

export default QuestionTab