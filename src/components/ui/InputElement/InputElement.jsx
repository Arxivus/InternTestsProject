import { Input } from "@mui/material"
import styles from './InputElement.module.scss'
import classNames from 'classnames'

const InputElement = ({ className, title, type, placeholder, tip }) => {

    return (
        <div className={classNames(styles.inputContainer, className)}>
            {title && <label className={styles.label} htmlFor={'field'}>{title}</label>}
            <Input 
                id='field'
                type={type}
                placeholder={placeholder}
                disableUnderline
            />
            {tip && <span className={styles.tip}>{tip}</span>}
        </div>
    )
}

export default InputElement