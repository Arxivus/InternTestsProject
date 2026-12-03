import { TextField } from "@mui/material"
import styles from './TextareaElement.module.scss'
import classNames from "classnames"

const TextareaElement = ({ title, className, placeholder, tip }) => {

    return (
        <div className={classNames(styles.textareaContainer, className)}>
            <label className={styles.label} htmlFor={'field'}>{title}</label>
            <TextField
                id='field'
                multiline
                minRows={1}
                placeholder={placeholder}
            />
            <span className={styles.tip}>{tip}</span>
        </div>
    )
}

export default TextareaElement