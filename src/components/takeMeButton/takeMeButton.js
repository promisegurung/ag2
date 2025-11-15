import React from 'react'
import arrow from '../../assets/arrow.svg'
import styles from './takeMeButton.module.css'


export default () =>
    <div className={styles.button}>
        <span>Take me somewhere</span>
        <img src={arrow} className={styles.arrow} />
    </div>
