import styles from './styles.module.css'

type InputDefaultFormProps = {
  id: string;
  labelText?: string;
} & React.ComponentProps<'input'>;

export function InputDefaultForm({ id, type, labelText, ...rest }: InputDefaultFormProps) {
  return (
  <>
    {labelText && <label htmlFor={id}>{labelText}</label>}
    <input className={styles.input} id={id} type={type} {...rest}/>
  </>
  )
}