import InputElement from '../ui/InputElement/InputElement'
import SelectElement from '../ui/SelectElement/SelectElement'
import styles from './AnswersFilter.module.scss'
import { ArrowDown } from '../../assets/svg/ArrowDown'

const AnswersFilter = () => {

    return (
        <div className={styles.filterBlock}>
            <InputElement
                className={styles.searchInput}
                placeholder={'Поиск по имени студента'}
            />
            <SelectElement
                className={styles.testSelector}
                options={[{ value: 'id', text: 'Тестирование на знание HR-процессов' }]}
                arrowIcon={ArrowDown}
            />
            <button className={styles.sortAnswersBtn}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.33333 10.6664L4.66667 13.3328L2 10.6664M4.66667 13.3328V2.66724M7.33333 2.66724H14M7.33333 5.33364H12M7.33333 8.00004H10" stroke-width="1.8" stroke-linecap="round" stroke="#666666" />
                </svg>
                <p>Сначала ранние</p>
            </button>
        </div>
    )
}

export default AnswersFilter