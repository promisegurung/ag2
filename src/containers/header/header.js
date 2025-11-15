import React from 'react'
import logo from '../../assets/aglogo.svg'
import styles from './header.module.css'
import Navigation from './navigation/navigation'


export default () =>
    <div className={styles.headerContainer}>
        <Navigation />
        <img src={logo} className={styles.logo} />
    </div>