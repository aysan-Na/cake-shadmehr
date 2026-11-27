import React from 'react'
import styles from "./FooterItem.module.css"

export default function FooterItem({title,caption,icon}) {
    return (
        <div className={styles.footer_description_box}>
            <div className={styles.footer_description_b_img}>
                <img src={icon} />
            </div>
            <div>
                <p>{title}</p>
                <span>{caption}</span>
            </div>
        </div>
    )
}
