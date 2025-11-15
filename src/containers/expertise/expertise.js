import React from 'react'
import styles from './expertise.module.css'

export default () =>
    <div className={styles.expertiseContainer}>
        <div>Our Expertise :</div>
        <div className={styles.options}>
            <span>Residential</span>
            <span>Retail</span>
            <span>Commerical</span>
        </div>
    </div>