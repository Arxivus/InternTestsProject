import { MenuItem, Select } from "@mui/material";
import styles from './SelectElement.module.scss'
import classNames from "classnames";

const SelectElement = ({ className, title, options, placeholder, tip, arrowIcon }) => {

    return (
        <div className={classNames(styles.selectContainer, className)}>
            { title && <label className={styles.label} htmlFor={'field'}>{title}</label> }
            <Select
                id='field'
                value={options?.[0].value}
                className={classNames(styles.selectStyle, className)}
                IconComponent={arrowIcon}
            >
                {
                    options?.map((option, index) => (
                        <MenuItem
                            key={index}
                            value={option.value}
                        >
                            {option.text}
                        </MenuItem>
                    ))
                }
            </Select>
            {tip && <span className={styles.tip}>{tip}</span>}
        </div>
    )
}

export default SelectElement