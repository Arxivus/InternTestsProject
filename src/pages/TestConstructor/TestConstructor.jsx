import { Link } from "react-router-dom"
import { AppRoutes } from "../../App"
import Layout from '../Layout/Layout'
import styles from './TestConstructor.module.scss'
import TestParameters from "../../components/TestParameters/TestParameters"
import ButtonElement from "../../components/ui/ButtonElement/ButtonElement"

const TestConstructor = () => {

    return (
        <Layout>
            <section className={styles.constructorSection}>
                <h1>Конструктор теста</h1>
                <TestParameters></TestParameters>
                <Link to={AppRoutes.Main}>
                    <ButtonElement isColored={true}>
                        На главную
                    </ButtonElement>
                </Link>
            </section>
        </Layout>
    )
}

export default TestConstructor