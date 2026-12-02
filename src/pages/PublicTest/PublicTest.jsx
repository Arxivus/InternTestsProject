import { AppRoutes } from '../../App'
import LinkGeneration from '../../components/LinkGeneration/LinkGeneration'
import QRElement from '../../components/QRElement/QRElement'
import ButtonElement from '../../components/ui/ButtonElement/ButtonElement'
import Layout from '../Layout/Layout'
import styles from './PublicTest.module.scss'
import { Link } from 'react-router-dom'

const PublicTest = () => {

    return (
        <Layout>
            <section className={styles.publicSection}>
                <div className={styles.testInfo}>
                    <div className={styles.title}>
                        <h1>Публикация</h1>
                        <span>Тестирование на знание HR-процессов</span>
                    </div>
                    <div className={styles.testParams}>
                        <span>5 вопросов</span>
                        <span>30 минут</span>
                        <span>Порог 70%</span>
                    </div>
                </div>
                <LinkGeneration />
                <div className={styles.publicState}>
                    <QRElement />
                    <div className={styles.block}>
                        <h4>Действия</h4>
                        <div className={styles.publicInfo}>
                            <div className={styles.infoParam}>
                                <span>Статус</span>
                                <p>Опубликован</p>
                            </div>
                            <div className={styles.infoParam}>
                                <span>Доступ</span>
                                <p>По ссылке</p>
                            </div>
                            <div className={styles.infoParam}>
                                <span>Срок действия</span>
                                <p>Не ограничен</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={styles.block}>
                    <div className={styles.navBlockTitle}>
                        <h4>Действия</h4>
                        <span>Тест опубликован</span>
                    </div>
                    <div className={styles.navButtons}>
                        <Link to={AppRoutes.TestConstructor}>
                            <ButtonElement>К конструктору</ButtonElement>
                        </Link>
                        <Link to={AppRoutes.Main}>
                            <ButtonElement>На главную</ButtonElement>
                        </Link>
                    </div>
                </div>
            </section>
        </Layout>
    )
}

export default PublicTest