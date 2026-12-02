import { Link } from "react-router-dom"
import { AppRoutes } from "../../App"
import Layout from '../Layout/Layout'
import styles from './TestConstructor.module.scss'
import TestParameters from "../../components/TestParameters/TestParameters"
import ButtonElement from "../../components/ui/ButtonElement/ButtonElement"
import QuestionsList from "../../components/QuestionsList/QuestionsList"
import QuestionCard from "../../components/QuestionCard/QuestionCard"

const TestConstructor = () => {

    return (
        <Layout>
            <section className={styles.constructorSection}>
                <h1>Конструктор теста</h1>
                <TestParameters />
                <div className={styles.constructorQuestions}>
                    <QuestionsList />
                    <QuestionCard />
                </div>
                <div className={styles.publicBtn}>
                    <Link to={AppRoutes.PublicTest}>
                        <ButtonElement isColored={true}>
                            Опубликовать
                        </ButtonElement>
                    </Link>
                </div>
            </section>
        </Layout>
    )
}

export default TestConstructor