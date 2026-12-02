import { MenuItem, Select } from '@mui/material'
import ButtonElement from '../ui/ButtonElement/ButtonElement'
import styles from './QuestionsList.module.scss'
import QuestionTab from '../QuestionTab/QuestionTab'

const QuestionsList = () => {

    return (
        <div className={styles.questionsPanel}>
            <h3>Вопросы</h3>
            <ButtonElement
                isColored={true}
            >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1 5.6672H10.3344M5.6672 1V10.3344" stroke-width="2" stroke-linecap="round" stroke="white" />
                </svg>
                <p>Добавить вопрос</p>
            </ButtonElement>
            <div className={styles.questionSelect}>
                <h4>Тип вопроса</h4>
                <Select
                    value={'single'}
                    className={styles.questionTypeSelect}
                    
                >
                    <MenuItem value={'single'}>Одиночный выбор</MenuItem>
                    <MenuItem value={'multiple'}>Множественный выбор</MenuItem>
                    <MenuItem value={'multiple'}>Ручной ввод</MenuItem>
                    <MenuItem value={'multiple'}>Упорядочивание</MenuItem>
                    <MenuItem value={'match'}>Соотнесение</MenuItem>
                </Select>
                <QuestionTab />
                <QuestionTab />
                <QuestionTab />
                <QuestionTab />
            </div>
        </div>
    )
}

export default QuestionsList