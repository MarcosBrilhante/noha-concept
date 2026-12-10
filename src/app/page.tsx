import Abertura from "@/components/Abertura";
import Origem from "@/components/Origem";
import LinhaDoTempo from "@/components/LinhaDoTempo";
import HomemModerno from "@/components/HomemModerno";
import Colecao from "@/components/Colecao";
import Numeros from "@/components/Numeros";
import Vitrine from "@/components/Vitrine";
import Lojas from "@/components/Lojas";
import Fechamento from "@/components/Fechamento";

export default function Home() {
  return (
    <main>
      <Abertura />
      <Origem />
      <LinhaDoTempo />
      <HomemModerno />
      <Colecao />
      <Vitrine />
      <Numeros />
      <Lojas />
      <Fechamento />
    </main>
  );
}
