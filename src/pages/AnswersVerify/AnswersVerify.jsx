import AnswersFilter from '../../components/AnswersFilter/AnswersFilter'
import Layout from '../Layout/Layout'
import styles from './AnswersVerify.module.scss'
import { answersQueue } from '../../mock/answersData'
import AnswerPreviewCard from '../../components/AnswerPreviewCard/AnswerPreviewCard'
import AnswerCheckBlock from '../../components/AnswerCheckBlock/AnswerCheckBlock'

const AnswersVerify = () => {

    return (
        <Layout contentClass={styles.lowPadding}>
            <section className={styles.queueSection}>
                <div className={styles.title}>
                    <h1>Очередь проверки</h1>
                    <span>Только открытые вопросы, которые требуют ручной оценки.</span>
                </div>
                <AnswersFilter />
                <div className={styles.answersSection}>
                    <div className={styles.answersList}>
                        <div className={styles.listTitle}>
                            <h4>Открытые вопросы</h4>
                            <span>4 ответа</span>
                        </div>
                        {
                            answersQueue?.map(answer => (
                                <AnswerPreviewCard answer={answer} />
                            ))
                        }
                    </div>
                    <AnswerCheckBlock />
                </div>
            </section>
        </Layout>
    )
}

export default AnswersVerify 