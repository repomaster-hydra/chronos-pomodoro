import styles from './styles.module.css';

export function Cycles() {
  return (
    <div className={styles.cycles}>
      <span>Ciclos:</span>

      <div className={styles.cycleDots}>
        <div className={`${styles.cycleDot} ${styles.workTime}`}></div>
        <div className={`${styles.cycleDot} ${styles.freeTime}`}></div>
        <div className={`${styles.cycleDot} ${styles.workTime}`}></div>
        <div className={`${styles.cycleDot} ${styles.freeTime}`}></div>
        <div className={`${styles.cycleDot} ${styles.workTime}`}></div>
        <div className={`${styles.cycleDot} ${styles.freeTime}`}></div>
        <div className={`${styles.cycleDot} ${styles.workTime}`}></div>
        <div className={`${styles.cycleDot} ${styles.freeLongTime}`}></div>
      </div>
    </div>
  )
}