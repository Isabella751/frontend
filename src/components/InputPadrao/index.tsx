import styles from './style.module.css'
import type { InputHTMLAttributes } from 'react';
//Estendemos os atributos padrões do HTML para o nosso input
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface InputPadraoProps extends InputHTMLAttributes<HTMLInputElement> {
  //children já é coberto pelo InputHTMLAttributes
}

export function InputPadrao({className, ...rest}: InputPadraoProps){
    return(
        <input
            className={`${styles.input} ${className || ''}`}
            {...rest}
        />
    );
}