"use client";

import React from 'react';
import styles from './Education.module.scss';
import EducationItem from "./EducationItem/EducationItem";
import Title from "@/components/UI/Elements/Title/Title";
import EducationData from '@/database/Education.json';
import Blobs from "@/components/UI/Elements/Blobs/Blobs";

export default function Education() {
    return (
        <section className={styles.section} id={'education'}>
            <Blobs type={'v3'} classVariable={`${styles.blob}`} />
            <header className={styles.header}>
                <Title color={'white'}><span>Education</span> <br />Background</Title>
            </header>
            {EducationData.map((item, index) => {
                return (
                    <EducationItem
                        key={index}
                        index={index}
                        degree={item.degree}
                        institution={item.institution}
                        duration={item.duration}
                        location={item.location}
                        color={item.color}
                    />
                );
            })}
        </section>
    );
}
