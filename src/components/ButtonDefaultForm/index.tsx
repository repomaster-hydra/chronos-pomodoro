import styles from './styles.module.css';


type ButtonDefaultFormProps = {
  icon: React.ReactNode,
  color?: 'green' | 'red'
} & React.ComponentProps<'button'>

export function ButtonDefaultForm({icon, color = 'green', ...props}: ButtonDefaultFormProps) {
  return (
    <button className={`${styles.button} ${styles[color]}` } {...props}>
      {icon}
    </button>
  )
}