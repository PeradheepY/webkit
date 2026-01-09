'use client';
import React from 'react'
import styles from './EducationItem.module.scss';

export default function EducationItem({ degree, institution, duration, location, color }) {
    return (
        <div className={styles.item} style={{ '--h': color.h, '--s': color.s, '--l': color.l }}>
            <div className={styles.left}>
                <div className={styles.title}>
                    <h3 data-text={degree}>{degree}</h3>
                </div>
                <span className={`${styles.info}`}>{institution}</span>
            </div>
            <div className={styles.right}>
                <span className={styles.info}>{duration}</span>
                <span className={styles.info}>{location}</span>
            </div>
        </div>
    )
}
