import styles from './MyTests.module.scss'
import Layout from '../Layout/Layout'
import ButtonElement from '../../components/ui/ButtonElement/ButtonElement'
import Table from '../../components/Table/Table'

const MyTests = ({ }) => {

    const tableTitles = ['Название', 'Дата создания', 'Статус', 'Прохождений']
    const tableRows = [
        ["Тестирование на знание HR-процессов", "12.03.2024", "Активен", 42],
        ["English Level A2-B1", "08.03.2024", "Активен", 18],
        ["Психологический профиль", "02.03.2024", "Черновик", 0],
        ["Тест на знание безопасности труда", "28.02.2024", "Завершён", 64],
        ["Тест на адаптивность и стрессоустойчивость", "21.02.2024", "Активен", 27]
    ]

    return (
        <Layout>
            <section className={styles.testsSection}>
                <div className={styles.title}>
                    <h1>Мои тесты</h1>
                    <ButtonElement isColored={true}>
                        Создать тест
                    </ButtonElement>
                </div>
                <div className={styles.testsStats}>
                    <div className={styles.statsCard}>
                        <span>Всего тестов</span>
                        <p>5</p>
                        <span>3 активных · 1 черновик · 1 завершён</span>
                    </div>

                    <div className={styles.statsCard}>
                        <span>Активных тестов</span>
                        <p>3</p>
                        <span>Доступны участникам по ссылке</span>
                    </div>
                    <div className={styles.statsCard}>
                        <span>Прошли тест</span>
                        <p>151</p>
                        <span>Всего завершённых попыток</span>
                    </div>
                </div>
                <Table
                    titles={tableTitles}
                    rows={tableRows}
                />
            </section>
        </Layout>
    )
}

export default MyTests