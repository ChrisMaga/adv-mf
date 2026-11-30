import type { Metadata } from "next";
import AreaPage from "@/components/AreaPage";
import Calculadora13 from "@/components/Calculadora13";

export const metadata: Metadata = {
  title: "13º Salário 2026: datas, cálculo e o que fazer se não pagarem | Santo André",
  description:
    "13º salário 2026: 1ª parcela até 30/11, 2ª até 18/12. Veja quem tem direito, como calcular o proporcional, os descontos de INSS e IR e o que fazer se a empresa não pagar.",
  alternates: { canonical: "/13-salario" },
  openGraph: { url: "/13-salario" },
};

export default function Page() {
  return (
    <AreaPage
      slug="13-salario"
      breadcrumb="13º salário"
      eyebrow="Direito do Trabalho · 13º salário 2026"
      titulo="13º salário 2026: quando cai, quanto você recebe e o que fazer se a empresa não pagar"
      intro="A 1ª parcela do 13º deve ser paga até 30 de novembro e a 2ª até 18 de dezembro. Veja quem tem direito, como calcular o valor proporcional e quais descontos são feitos, em linguagem simples."
      waTexto="Olá, tenho uma dúvida sobre o meu 13º salário."
      situacoesEyebrow="O que você precisa saber"
      situacoesTitulo="As regras do 13º em 6 pontos"
      situacoes={[
        { t: "Quem tem direito", d: "Todo empregado com carteira assinada, inclusive doméstico, rural, temporário e avulso, que trabalhou pelo menos 15 dias no ano." },
        { t: "Valor proporcional", d: "Você recebe 1/12 da remuneração por mês trabalhado. O mês com 15 dias ou mais de trabalho conta como mês inteiro." },
        { t: "Horas extras e comissões", d: "O que você recebe com frequência, como horas extras, adicionais noturno, de insalubridade ou periculosidade e comissões, entra no cálculo pela média." },
        { t: "Descontos", d: "A 1ª parcela vem sem descontos. INSS e, quando houver, Imposto de Renda são descontados na 2ª parcela. A empresa também deposita o FGTS sobre o 13º." },
        { t: "Saiu da empresa", d: "Quem pediu demissão ou foi dispensado sem justa causa recebe o 13º proporcional na rescisão. Na dispensa por justa causa, em regra, não." },
        { t: "Afastamento pelo INSS", d: "No auxílio-doença, a empresa paga o 13º dos meses trabalhados e o INSS paga o abono anual do período afastado. Na licença-maternidade, o 13º é pago normalmente." },
      ]}
      extra={<Calculadora13 />}
      heroSecundario={{ label: "Calcular meu 13º", href: "#calcule" }}
      destaque={{
        tipo: "passos",
        eyebrow: "Calendário 2026",
        titulo: "Fique atento às datas do 13º",
        passos: [
          { t: "1ª parcela até 30/11", d: "Corresponde, em regra, à metade do salário do mês anterior, sem descontos. Pode ter sido adiantada nas férias, se você pediu." },
          { t: "2ª parcela até 18/12", d: "O prazo legal é 20/12, mas em 2026 cai num domingo. Por isso o pagamento deve sair até sexta, 18/12, já com os descontos." },
          { t: "Não pagaram?", d: "Atraso ou falta de pagamento pode gerar multa administrativa para a empresa. Você pode cobrar até 2 anos depois de sair, referente aos últimos 5 anos." },
        ],
      }}
      documentosEyebrow="Para conferir o seu 13º"
      documentosTitulo="O que separar se o valor parecer errado"
      documentos={[
        "Holerites do ano, inclusive o do 13º",
        "Carteira de trabalho ou contrato",
        "Comprovantes de horas extras, comissões e adicionais",
        "Extrato do FGTS, para ver se houve depósito sobre o 13º",
        "Termo de rescisão (TRCT), se saiu da empresa",
        "Atestados e carta do INSS, se ficou afastado",
      ]}
      atendentes={[
        {
          foto: "/equipe/eduardo.jpg",
          nome: "Dr. Eduardo Macedo Faria",
          oab: "OAB/SP 293.029",
          texto: "Atua em Direito do Trabalho, incluindo verbas como 13º salário, horas extras e rescisão.",
        },
      ]}
      faqTitulo="Perguntas sobre o 13º salário"
      faqs={[
        { q: "A empresa pode pagar o 13º em uma parcela só?", a: "Pode pagar tudo de uma vez, desde que até 30 de novembro, que é o prazo da 1ª parcela. Pagar tudo só em dezembro não é permitido." },
        { q: "Tem Imposto de Renda no 13º em 2026?", a: "O 13º tem tributação separada do salário, descontada na 2ª parcela. Em 2026, com a nova regra do Imposto de Renda, quem tem 13º de até R$ 5.000 em regra fica isento, e entre R$ 5.000 e R$ 7.350 o desconto é reduzido. O INSS continua sendo descontado." },
        { q: "Fui demitido. Recebo o 13º?", a: "Sim, o proporcional aos meses trabalhados no ano, pago junto com as verbas da rescisão, em até 10 dias depois do fim do contrato. A exceção, em regra, é a dispensa por justa causa." },
        { q: "Trabalhei poucos meses neste ano. Tenho direito?", a: "Sim. Basta ter trabalhado pelo menos 15 dias em algum mês. Você recebe 1/12 da remuneração para cada mês com 15 dias ou mais de trabalho." },
        { q: "O que fazer se a empresa não pagar o 13º?", a: "Guarde os holerites e verifique o extrato do FGTS. Você pode procurar o sindicato, fazer denúncia ao Ministério do Trabalho ou buscar orientação jurídica. Cada situação precisa ser analisada com os documentos." },
      ]}
      ctaTitulo="Ficou com dúvida sobre o seu 13º?"
    />
  );
}
