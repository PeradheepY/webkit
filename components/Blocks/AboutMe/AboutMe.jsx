"use client";

import React from 'react';
import styles from './AboutMe.module.scss';
import Title from "@/components/UI/Elements/Title/Title";
import TextReveal from "@/components/UI/Elements/TextReveal/TextReveal";
import Blobs from "@/components/UI/Elements/Blobs/Blobs";

export default function AboutMe() {
    return (
        <section className={styles.section} id={'about'}>
            <Blobs type={'v1'} classVariable={`${styles.blob}`} />
            <div className={styles.container}>
                <header className={styles.header}>
                    <Title heading={'h2'} color="white">
                        <span>About</span> Me
                    </Title>
                </header>
                <div className={styles.content}>
                    <TextReveal className={styles.description}>
                        Passionate about Programming with an Agriculture background, always eager to learn new things and expand my skill set. Dedicated to bridging technology and innovation to create impactful solutions.
                    </TextReveal>
                    <div className={styles.highlights}>
                        <div className={styles.highlight}>
                            <span className={styles.label}>Agriculture Background</span>
                        </div>
                        <div className={styles.highlight}>
                            <span className={styles.label}>Full Stack Developer</span>
                        </div>
                        <div className={styles.highlight}>
                            <span className={styles.label}>Innovation Driven</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
