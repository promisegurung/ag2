import React from 'react'
import styles from './dualCalls.module.css'

export default () =>
    <div className={styles.dualCallContainer}>
        <div className={styles.leftPanel}>
            <span className={styles.title}>Get In Touch</span>
            <span className={styles.button}>LEAVE A MESSAGE</span>
        </div>
        <div className={styles.rightPanel}>
            <span className={styles.title}>Start A Project</span>
            <span className={styles.button}>GET A QUOTATION</span>
        </div>
    </div>