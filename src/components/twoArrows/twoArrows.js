import React from 'react'
import styles from './twoArrows.module.css'
import arrow from '../../assets/arrow.svg'

export default () =>
    <div>
        <img src={arrow} className={styles.prevArrow} />
        <img src={arrow} className={styles.nextArrow} />
    </div>
