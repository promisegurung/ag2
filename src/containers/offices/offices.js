import React from "react";
import email from "../../assets/email.svg";
import facebook from "../../assets/facebook.svg";
import instagram from "../../assets/instagram.svg";
import linkedIn from "../../assets/linkedIn.svg";
import location from "../../assets/location.svg";
import phone from "../../assets/phone.svg";
import twitter from "../../assets/twitter.svg";
import styles from "./offices.module.css";

export default () => (
  <div className={styles.officesContainer}>
    <LondonOffice />
    <MadridOffice />
    <SocialLinks />
  </div>
);

const LondonOffice = () =>
  <div className={styles.office}>
    <p className={styles.title}>London Office</p>
    <div className={styles.label}>
      <img src={location}></img>
      <div className={styles.address}>
        <span>Unit 8, 58 Marsh Wall</span>
        <span>Canary Wharf, London</span>
        <span>E14 9TP</span>
      </div>
    </div>
    <div className={styles.label}>
      <img src={phone}></img>
      <div className={styles.contact}>
        <span>+ 020 3475 6828</span>
        <span>+ 44 7932 338646</span>
      </div>
    </div>
    <div className={styles.label}>
      <img src={email}></img>
      <span>info@agdesignconstruction.com</span>
    </div>
  </div>

const MadridOffice = () =>
  <div className={styles.office}>
    <p className={styles.title}>Madrid Office</p>
    <div className={styles.label}>
      <img src={location}></img>
      <div className={styles.address}>
        <span>Plaza de la Ciudad de Salta</span>
        <span>4, 5J, 28043</span>
        <span>Madrid, Spain</span>
      </div>
    </div>
    <div className={styles.label}>
      <img src={phone}></img>
      <div className={styles.contact}>
        <span>+ 34 9139 28394</span>
        <span>+ 44 7932 338646</span>
      </div>
    </div>
    <div className={styles.label}>
      <img src={email}></img>
      <span>info@agdesignconstruction.com</span>
    </div>
  </div>

const SocialLinks = () =>
  <div className={styles.office}>
    <p className={styles.title}>Connect</p>
    <div className={styles.links}>
      <img src={facebook}></img>
      <img src={twitter}></img>
      <img src={linkedIn}></img>
      <img src={instagram}></img>
    </div>
  </div>