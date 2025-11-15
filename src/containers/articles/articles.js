import React from 'react'
import styles from './articles.module.css'
import TakeMeButton from '../../components/takeMeButton/takeMeButton'
import TwoArrows from '../../components/twoArrows/twoArrows'

export default () =>
    <div className={styles.articlesContainer}>
        <div>Our Inspiration :</div>
        <div className={styles.articles}>
            <Article />
            <Article />
            <Article />
        </div>
        <div className={styles.controls}>
            <TwoArrows />
            <TakeMeButton />
        </div>
    </div>

const Article = () =>
    <div className={styles.article}>
        <div className={styles.image} />
        <div className={styles.content}>
            <span className={styles.title}>Article Lorem Ipsum Dolor Header</span>
            <span>Jan 20, 2020 - Raquel Garcia</span>
        </div>
    </div>