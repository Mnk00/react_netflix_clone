import styles from "./hero.module.css";
import { IoHeart } from "react-icons/io5";
import { FaCompass } from "react-icons/fa";
import { MdOutlineUpcoming } from "react-icons/md";
import { IoMdPerson } from "react-icons/io";
import { MdGroups2 } from "react-icons/md";
import { IoSettings } from "react-icons/io5";
import { RiLoginBoxFill } from "react-icons/ri";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { TiPlug } from "react-icons/ti";
import { IoIosNotificationsOutline } from "react-icons/io";
import { LuMessageCircleMore } from "react-icons/lu";
import { CgProfile } from "react-icons/cg";

function herosection() {
  return (
    <>
      <div className={styles.hero}>
        <div className={styles.left}>
          <div className={styles.top}>
            <p>Netflix</p>
            <span>.</span>
          </div>
          <div className={styles.catg}>
            <div className={styles.center}>
              <span>Menu</span>
              <ul id={styles.browser}>
                <li>
                  <FaCompass />
                  Browser
                </li>
                <li>
                  <IoHeart /> Watchlist
                </li>
                <li>
                  <MdOutlineUpcoming /> Coming soon
                </li>
              </ul>
            </div>
            <div className={styles.public}>
              <span>Social</span>
              <ul id={styles.social}>
                <li>
                  <IoMdPerson />
                  Friends
                </li>
                <li>
                  <MdGroups2 />
                  Parties
                </li>
              </ul>
            </div>
            <div className={styles.general}>
              <span>General</span>
              <ul>
                <li>
                  <IoSettings />
                  Settings
                </li>
                <li>
                  <RiLoginBoxFill />
                  Login
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.head}>
            <div className={styles.arrow}>
              <IoIosArrowBack />
              <IoIosArrowForward />
            </div>
            <div className={styles.search}>
              <input type="search" id="search" placeholder="Search.." />
            </div>
            <div className={styles.other}>
              <IoIosNotificationsOutline />
              <LuMessageCircleMore />
              <CgProfile />
            </div>
          </div>
          <div className={styles.bottom}>
            <div className={styles.banner}>
              <img src="https://images.unsplash.com/photo-1780498178900-11cc901d9eab?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dhttps://images.unsplash.com/photo-1780498178900-11cc901d9eab?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
              <p>10XP /episode</p>
              <div className={styles.namings}>
                <h1>Mountains</h1>
              </div>
              <div className={styles.otherinfo}>
                <h5>5 seasons</h5>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bar}>bar</div>
      </div>
    </>
  );
}

export default herosection;
