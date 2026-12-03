import ButtonElement from '../ui/ButtonElement/ButtonElement'
import InputElement from '../ui/InputElement/InputElement'
import TextareaElement from '../ui/TextareaElement/TextareaElement'
import styles from './AnswerCheckBlock.module.scss'

const AnswerCheckBlock = ({ answer }) => {

    return (
        <div>
            <div className={styles.checkBlockHeader}>
                <h3>Федотова Ольга Викторовна</h3>
                <p>Тестирование на знание HR-процессов · HR-2024-01</p>
                <p>5 вопросов · Максимум 20 баллов · Порог 14 баллов (70%)</p>
            </div>
            <div className={styles.checkBlockBody}>
                <div className={styles.questionInfo}>
                    <div className={styles.questionNumber}>
                        <h5>Вопрос 3 · Открытый ответ</h5>
                        <span>Максимум 4 балла</span>
                    </div>
                    <h4>Опишите основные этапы адаптации нового сотрудника: от подготовки к выходу до завершения испытательного срока. Что нужно сделать на каждом этапе?</h4>
                    <p>Критерии: подготовка до выхода, знакомство с компанией, вхождение в работу, оценка итогов адаптации — по 1 баллу за каждый раскрытый этап.</p>
                </div>
                <div className={styles.studentAnswer}>
                    <div className={styles.answerInfo}>
                        <p>Ответ студента</p>
                        <span>Сегодня, 09:15</span>
                    </div>
                    <div className={styles.answerBlock}>
                        <p>
                            До выхода сотрудника нужно подготовить рабочее место и доступы, отправить приветственное письмо с графиком первого дня и назначить наставника.

                            В первый день HR знакомит новичка с командой, правилами компании и внутренними сервисами. Руководитель объясняет обязанности и ожидания от работы.

                            В первые недели сотрудник проходит обучение и выполняет первые задачи с помощью наставника. Руководитель постепенно усложняет задачи, а наставник отвечает на вопросы. После этого сотрудник переходит к самостоятельной работе.
                        </p>
                    </div>
                </div>
                <div className={styles.expertReview}>
                    <div className={styles.expertReviewTitle}>
                        <p>Оценка эксперта</p>
                        <div>
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_49_831)">
                                    <path d="M7.50021 2.49949L9.50039 4.49945M10.5875 3.40566C10.8518 3.14138 11.0004 2.78291 11.0004 2.4091C11.0005 2.0353 10.852 1.6768 10.5877 1.41245C10.3234 1.1481 9.96488 0.999559 9.59104 0.999512C9.2172 0.999465 8.85866 1.14791 8.59428 1.4122L1.92068 8.08658C1.80458 8.20233 1.71872 8.34484 1.67066 8.50157L1.0101 10.6775C0.997178 10.7208 0.996202 10.7667 1.00728 10.8105C1.01835 10.8542 1.04106 10.8941 1.07301 10.926C1.10495 10.9579 1.14492 10.9806 1.1887 10.9916C1.23247 11.0026 1.27841 11.0015 1.32163 10.9885L3.49832 10.3285C3.65492 10.2809 3.79744 10.1956 3.91336 10.08L10.5875 3.40566Z" stroke-width="1.6" stroke-linecap="round" stroke="#666666" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_49_831">
                                        <rect width="12" height="12" fill="white" />
                                    </clipPath>
                                </defs>
                            </svg>
                            <span>Не сохранено</span>
                        </div>
                    </div>
                    <div className={styles.expertPoints}>
                        <InputElement
                            className={styles.pointsInput}
                            title={'Балл за ответ'}
                        />
                        <div className={styles.expertPointsDescr}>
                            <p>Допустимый балл: от 0 до 4</p>
                            <p>Оцените полноту и точность ответа по критериям.</p>
                        </div>
                    </div>
                    <TextareaElement
                        className={styles.reviewText}
                        title={'Комментарий студенту'}
                    />
                </div>
                <div className={styles.answerResult}>
                    <h5>Предварительный итог · ещё не сохранён</h5>
                    <div className={styles.resultPoints}>
                        <div className={styles.resultPointsBlock}>
                            <p>Автопроверка</p>
                            <span>12 / 16</span>
                            <p>Остальные 4 вопроса</p>
                        </div>
                        <span>+</span>
                        <div className={styles.resultPointsBlock}>
                            <p>Автопроверка</p>
                            <span>3 / 4</span>
                            <p>Введённый балл</p>
                        </div>
                        <span>=</span>
                        <div className={styles.resultPointsBlock}>
                            <p>Предварительно</p>
                            <span>15 / 20</span>
                            <p>Порог: 14 из 20</p>
                        </div>
                    </div>
                    <p className={styles.resultTip}>После сохранения ручная оценка автоматически прибавится к автопроверке и определит финальный статус прохождения теста.</p>
                </div>
            </div>
            <div className={styles.checkBlockFooter}>
                <p className={styles.checkBlockTip}>Ответ останется в очереди, пока вы не сохраните оценку.</p>
                <ButtonElement isColored={true} className={styles.saveBtn}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13.3328 4L6.00024 11.3328L2.66724 7.99971" stroke-width="2" stroke-linecap="round" stroke="white" />
                    </svg>
                    <p>Сохранить оценку</p>
                </ButtonElement>
            </div>
        </div>
    )
}

export default AnswerCheckBlock