import Image from "next/image";
import styles from './about.module.css';
const AboutPage = () => {

  return(

    <div>
      <div className={styles.imgContainer}>
              <Image src="https://images.pexels.com/photos/19882598/pexels-photo-19882598.jpeg" alt="ABOUT IMAGE" fill/>
      </div>
    </div>
  )
}

export default AboutPage;