import React from 'react'
import styles from './services.module.css'

export default () =>
    <div className={styles.expertiseContainer}>
        <div>Our Services :</div>
        <div className={styles.options}>
            <span>Design & Planning</span>
            <span>Construction</span>
            <span>Project Management</span>
        </div>
    </div>