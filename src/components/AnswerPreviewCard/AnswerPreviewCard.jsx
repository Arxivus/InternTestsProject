import styles from './AnswerPreviewCard.module.scss'
import classNames from 'classnames'

const AnswerPreviewCard = ({ answer }) => {

    const answerInfo = answer.listPreview

    return (
        <div className={classNames(styles.cardBlock, answer.isActive? styles.active : '')}>
            <div className={styles.userInfo}>
                <span className={styles.icon}>АA</span>
                <h4>{answer.user.fullName}</h4>
            </div>
            <div className={styles.aboutTestInfo}>
                <p className={styles.testTitle}>{answerInfo.testTopic}</p>
                <p className={styles.question}>{answerInfo.questionLabel}</p>
            </div>
            <div className={styles.userAnswer}>
                <p>{answerInfo.answerPreview}</p>
            </div>
            <div className={styles.answerSpecialInfo}>
                <span className={styles.answerDate}>{answerInfo.time}</span>
                <span className={styles.answerStatus}>{answerInfo.status}</span>
            </div>
        </div>
    )
}

export default AnswerPreviewCard
 