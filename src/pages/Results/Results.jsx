import { Table } from '@mui/material'
import ResultsFilter from '../../components/ResultsFilter/ResultsFilter'
import Layout from '../Layout/Layout'
import styles from './Results.module.scss'
import TestResultsTable from '../../components/TestResultsTable/TestResultsTable'
import { usersData } from '../../mock/usersData'

const Results = () => {

    return (
        <Layout>
            <section className={styles.resultsSection}>
                <div className={styles.resultsInfo}>
                    <div className={styles.title}>
                        <h1>Результаты тестирования</h1>
                        <span>Тестирование на знание HR-процессов · ID: HR-2024-01 · 42 прохождения</span>
                    </div>
                    <div className={styles.resultsParams}>
                        <div className={styles.resultsParamInfo}>
                            <span>42</span>
                            <p>прохождений</p>
                        </div>
                        <div className={styles.resultsParamInfo}>
                            <span>70%</span>
                            <p>порог</p>
                        </div>
                        <div className={styles.resultsParamInfo}>
                            <span>20</span>
                            <p>макс. баллов</p>
                        </div>
                    </div>
                </div>
                <ResultsFilter />
                <TestResultsTable rows={usersData} />
            </section>
        </Layout>
    )
}

export default Results