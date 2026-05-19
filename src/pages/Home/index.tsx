
import { Container } from '../../components/Container';
import { MainForm } from '../../MainForm';

export function Home() {
  return (
    <>
      <Container>
      <MainForm
    aoAdicionar={aoAdicionar}
    aoAtualizar={aoAtualizar}
    cursoEmEdicao={cursoEmEdicao}
      ></MainForm>
      </Container>


      

      </>
   
  );
}