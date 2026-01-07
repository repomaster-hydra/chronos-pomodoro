import { Container } from "../../components/Container";
import { CounterDown } from "../../components/CounterDown";
import { MainForm } from "../../components/MainForm";
import { MainTemplate } from "../../templates/MainTemplate";

export function Home() {
  return (
    <MainTemplate>
      <Container>
        <CounterDown/>
      </Container>

      <Container>
        <MainForm />
      </Container>
    </MainTemplate>
  )
}