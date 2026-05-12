import { BotaoPadrao } from '../../components/BotaoPadrao';
import { Container } from '../../components/Container';
import { InputPadrao } from '../../components/InputPadrao';
import { MainForm } from '../../MainForm';

export function Home() {
  return (
    <>
      <Container>
      <h1>Olá da Home</h1>
      </Container>

      <BotaoPadrao>Clique aqui</BotaoPadrao>
      <InputPadrao />

      <MainForm />

      </>
   
  );
}