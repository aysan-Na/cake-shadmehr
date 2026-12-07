import React from 'react'
import styles from "./Footer.module.css"
import FooterItem from '@/components/templates/FooterItem/FooterItem'


export default function Footer() {
  return (
    <footer>
        <div className={styles.footer}>
            <div className={styles.footer_description}>
                <FooterItem title="تلفن تماس" caption="09133654513" icon={"/img/icon-telefon.svg"} />
                <FooterItem title="آدرس" caption="الیگودرز،کیلومتر 20 جاده اصفهان" icon={"/img/icon-location.svg"} />
                <FooterItem title="ساعات کاری" caption="8 صبح الی 11 شب" icon={"/img/icon-time.svg"} />
            </div>
            <hr />
            <div className={styles.footer_links}>
                <div className={styles.footer_right}>
                    <a href="blankaMain.html">
                        <div className={styles.logo} >
                            <img src="/img/logo-noBg.png"/>
                        </div>
                    </a>
                </div>
                <div className={styles.footer_Middle}>
                    <nav>
                        <ul style={{listStyle:"none",display:"flex",gap:"2.5rem"}}>
                            <li className={styles.footer_Middle_li}><a href="#">خانه</a></li>
                            <li className={styles.footer_Middle_li}><a href="#">محصولات</a></li>
                            <li className={styles.footer_Middle_li}><a href="#">مجله</a></li>
                        </ul>
                    </nav>
                </div>
                <div className={styles.footer_end}>
                    <div className={styles.footer_media}>
                        <img src={"/img/icon-insta.svg"} alt="اینستاگرام" />
                    </div>
                    <div className={styles.footer_media}>
                        <img src={"/img/icon-whatsapp.svg"} alt="واتساپ" />
                    </div>
                    <div className={styles.footer_media}>
                        <img src={"/img/icon-telegram.svg"} alt="تلگرام" />
                    </div>
                </div>
            </div>
            <div className={styles.footer_rights}>
                <div>
                    <p>تمام حقوق این سایت متعلق به شرکت دردانه کیک زاگرس می باشد.</p>
                </div>
                <div>
                    <img src={"img/Enamad.png"} alt="انماد" />
                </div>
                
            </div>
        </div>
    </footer>
  )
}
