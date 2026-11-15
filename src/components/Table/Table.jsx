import styles from './Table.module.scss'

const Table = ({ titles, rows }) => {

    return (
        <div className={styles.tableWrapper}>
            <table>
                <thead>
                    <tr>
                        {
                            titles?.map(((title, index) => (
                                <th key={index}>{title}</th>
                            )))
                        }
                    </tr>
                </thead>
                <tbody>
                    {
                        rows?.map((row, index) => (
                            <tr key={index}>
                                {
                                    row?.map((value, index) => (
                                        <td key={index}>{value}</td>
                                    ))
                                }
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default Table