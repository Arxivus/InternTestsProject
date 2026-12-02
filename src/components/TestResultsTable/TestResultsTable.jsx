import styles from './TestResultsTable.module.scss'
import ButtonElement from '../ui/ButtonElement/ButtonElement'

const TestResultsTable = ({ rows }) => {

    return (
        <div className={styles.testTableContainer}>
            <div className={styles.testTableWrapper}>
                <table>
                    <thead>
                        <tr>
                            <th>ФИО</th>
                            <th>Email</th>
                            <th>Telegram</th>
                            <th>Баллы</th>
                            <th>Статус</th>
                            <th>Проверка</th>
                            <th>Действие</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            rows?.map((row, index) => (
                                <tr key={index}>
                                    <td>
                                        <div className={styles.name}>
                                            <span className={styles.icon}>АA</span>
                                            <p>{row.name}</p>
                                        </div>
                                    </td>
                                    <td>{row.email}</td>
                                    <td>{row.telegram}</td>
                                    <td className={styles.score}><b >{row.score}</b> / 20</td>
                                    <td className={styles.status}>
                                        {
                                            row.status == 'passed' ? <div className={styles.statusPass}>{row.statusText}</div>
                                                : row.status == 'failed' ? <div className={styles.statusFail}>{row.statusText}</div>
                                                    : <div className={styles.statusWait}>{row.statusText}</div>
                                        }
                                    </td>
                                    <td className={styles.check}>
                                        {
                                            row.action == 'auto' ? <div className={styles.autoCheck}>Авто ✓</div> : <div className={styles.needCheck}>Нужна ✎</div>
                                        }
                                    </td>
                                    <td>
                                        <ButtonElement className={styles.viewWorkBtn}>
                                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <g clip-path="url(#clip0_49_492)">
                                                    <path d="M12.25 5.25V1.75H8.75M12.25 1.75L5.83333 8.16667M10.5 7.58333V11.0833C10.5 11.3928 10.3771 11.6895 10.1583 11.9083C9.9395 12.1271 9.64275 12.25 9.33333 12.25H2.91667C2.60725 12.25 2.3105 12.1271 2.09171 11.9083C1.87292 11.6895 1.75 11.3928 1.75 11.0833V4.66667C1.75 4.35725 1.87292 4.0605 2.09171 3.84171C2.3105 3.62292 2.60725 3.5 2.91667 3.5H6.41667" stroke-width="2" stroke-linecap="round" stroke="#322669" />
                                                </g>
                                                <defs>
                                                    <clipPath id="clip0_49_492">
                                                        <rect width="14" height="14" fill="white" />
                                                    </clipPath>
                                                </defs>
                                            </svg>
                                            <p>Открыть работу</p></ButtonElement>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
            <div className={styles.operationsBlock}>
                <ButtonElement className={styles.backBtn}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7.99999 3.33276L3.33279 7.99996L7.99999 12.6672M3.33279 7.99996H12.6672" stroke-width="2" stroke-linecap="round" stroke="#111111" />
                    </svg>
                    <p>К списку тестов</p>
                </ButtonElement>
                <div></div>
                <div className={styles.exportBlock}>
                    <ButtonElement className={styles.exportBtn}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8 10V2M11.3333 6.66667L8 10L4.66667 6.66667M14 10V12.6667C14 13.0203 13.8595 13.3594 13.6095 13.6095C13.3594 13.8595 13.0203 14 12.6667 14H3.33333C2.97971 14 2.64057 13.8595 2.39052 13.6095C2.14048 13.3594 2 13.0203 2 12.6667V10" stroke-width="2" stroke-linecap="round" stroke="#322669" />
                        </svg>
                        <p>Экспорт в Excel</p>
                    </ButtonElement>
                    <span>.xlsx содержит все данные, не только видимую страницу</span>
                </div>
            </div>
        </div>
    )
}

export default TestResultsTable