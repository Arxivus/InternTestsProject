import styles from './ButtonElement.module.scss'
import classNames from 'classnames'

const ButtonElement = ({ className, onClick, children, isColored, disabled }) => {

    return (
        <button
            className={classNames(styles.btn, isColored ? styles.colored : styles.outlined, className)}
            disabled={disabled}
            onClick={onClick}
        >
            {children}
        </button>
    )
}

export default ButtonElement