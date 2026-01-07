import styles from './styles.module.css';

type HeadingProps = {
    children: React.ReactNode;
}

export function Heading({ children }: HeadingProps) { {/* forma de desestruturar o objeto */}
    return <h1 className={styles.heading}> {children} </h1>;
}