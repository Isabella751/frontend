import styles from './style.module.css';
import { useState, useEffect } from "react";
import { Container } from '../component/Container';
import { InputPadrao } from '../component/InputPadrao';
import { BotaoPadrao } from '../component/BotaoPadrao';
/* fazendo contrato dos recursos*/

interface DadosCurso {
    nomeCurso: string;
    periodo: string;
    cursoEmEdicao: any | null;

}

interface MainFormProps {
    aoAdicionar:(curso:any) => void;
    aoAtualizar:(curso:any) => void;
}
export function MainForm({aoAdicionar, aoAtualizar , cursoEmEdicao}
    : MainFormProps) {
    const [dadosCurso, setDadosCurso] = useState<DadosCurso>({
        nomeCurso: '',
        periodo: '',
    });
    useEffect(() => {
        if (cursoEmEdicao) {
            setDadosCurso({
                nomeCurso: cursoEmEdicao.nome,
                periodo: cursoEmEdicao.periodo
            });
            } else {
                setDadosCurso({
                    nomeCurso: '',
                    periodo: '',});
            }
    }, [cursoEmEdicao]);
    const lidarcomaMudanca = (e: React.ChangeEvent<HTMLInputElement> | HTMLSelectElement) => {
        setDadosCurso({
            ...dadosCurso,
            [e.target.name]: e.target.value,
        });
    }

    return (
        <>
            <h1>Olá do MainForm</h1>    
        </>
    );
}