import ButtonElement from '../ui/ButtonElement/ButtonElement'
import InputElement from '../ui/InputElement/InputElement'
import SelectElement from '../ui/SelectElement/SelectElement'
import styles from './ResultsFilter.module.scss'
import { ArrowDown } from '../../assets/svg/ArrowDown'

const ResultsFilter = () => {

    return (
        <div className={styles.filtrationBlock}>
            <h4>Поиск и фильтры</h4>
            <div className={styles.filters}>
                <InputElement
                    className={styles.filterParam} 
                    title={'Поиск по имени или email'}
                    type={'text'}
                    placeholder={'Введите имя или email...'}
                />
                <SelectElement
                    className={styles.filterParam}
                    title={'Статус'} 
                    options={[{value: 'all', text: 'Показать всех'}]} 
                    arrowIcon={ArrowDown}
                />
                <SelectElement
                    className={styles.filterParam}
                    title={'Проверка'} 
                    options={[{value: 'all', text: 'Все'}]} 
                    arrowIcon={ArrowDown}
                />
                <SelectElement
                    className={styles.filterParam}
                    title={'Баллы'}
                    options={[{value: '20', text: '0 – 20'}]} 
                    arrowIcon={ArrowDown}
                    
                />
                <ButtonElement className={styles.resetBtn}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clip-path="url(#clip0_49_450)">
                            <path d="M1.75 7C1.75 8.03835 2.05791 9.05339 2.63478 9.91674C3.21166 10.7801 4.0316 11.453 4.99091 11.8504C5.95022 12.2477 7.00582 12.3517 8.02422 12.1491C9.04262 11.9466 9.97808 11.4465 10.7123 10.7123C11.4465 9.97808 11.9466 9.04262 12.1491 8.02422C12.3517 7.00582 12.2477 5.95022 11.8504 4.99091C11.453 4.0316 10.7801 3.21166 9.91674 2.63478C9.05339 2.05791 8.03835 1.75 7 1.75C5.53231 1.75552 4.12357 2.32821 3.06833 3.34833L1.75 4.66667M4.66667 4.66667H1.75V1.75" stroke-width="2" stroke-linecap="round" stroke="#666666" />
                        </g>
                        <defs>
                            <clipPath id="clip0_49_450">
                                <rect width="14" height="14" fill="white" />
                            </clipPath>
                        </defs>
                    </svg>
                    <p>Сбросить</p>
                </ButtonElement>
            </div>
            <div className={styles.additionalFilters}>
                <ButtonElement className={styles.filterBtn}>Показать всех</ButtonElement>
                <ButtonElement className={styles.filterBtn}>Только прошедших</ButtonElement>
                <ButtonElement className={styles.filterBtn}>Только не прошедших</ButtonElement>
            </div>
        </div>
    )
}

export default ResultsFilter