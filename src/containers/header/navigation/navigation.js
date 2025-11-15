import React from 'react'
import styles from './navigation.module.css'

export default () =>
    <div className={styles.navigationContainer}>
        <span className={styles.active}>Home</span>
        <span>Projects</span>
        <span>Services</span>
        <span>About</span>
        <span>Blog</span>
    </div>