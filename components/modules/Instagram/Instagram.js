import React from 'react'
import styles from "./Instagram.module.css"

export default function Instagram() {
  return (
    <section>
            <div className={styles.instagram}>
                <div className={styles.insta_id}>
                    <div style={{display: "block"}}>
                        <div><span>اینستاگرام </span><span> ما</span></div>
                        <p>Cake.shadmehr@</p>
                    </div>
                </div>
                <div className={styles.insta_img}>
                    <img src="/img/instagram.png" alt="id" />
                </div>
            </div>
        </section>
  )
}
