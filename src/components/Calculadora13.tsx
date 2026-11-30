"use client";

import { useMemo, useState } from "react";

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function paraNumero(texto: string) {
  const limpo = texto.replace(/[^\d,.-]/g, "").replace(/\./g, "").replace(",", ".");
  const n = Number(limpo);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** Calculadora simples do 13º bruto (antes de INSS e Imposto de Renda). */
export default function Calculadora13() {
  const [salario, setSalario] = useState("");
  const [media, setMedia] = useState("");
  const [meses, setMeses] = useState(12);

  const r = useMemo(() => {
    const base = paraNumero(salario) + paraNumero(media);
    const total = (base / 12) * meses;
    return { base, total, primeira: total / 2, segunda: total / 2 };
  }, [salario, media, meses]);

  return (
    <section id="calcule" className="bg-white">
      <div className="container-site grid grid-cols-1 items-start gap-10 py-[88px] lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <p className="eyebrow m-0 text-ouro-escuro">Calcule o seu</p>
          <h2 className="m-0 font-title font-extrabold leading-[1.15]" style={{ fontSize: "clamp(28px, 3.4vw, 40px)" }}>
            Quanto você deve receber de 13º?
          </h2>
          <p className="m-0 text-[17px] text-texto">
            O 13º corresponde a 1/12 da remuneração para cada mês trabalhado no ano. O mês em que você trabalhou 15 dias ou mais
            conta como mês inteiro. Horas extras, adicionais e comissões habituais entram pela média.
          </p>
          <p className="m-0 text-sm text-texto">
            A conta é uma estimativa do valor bruto, antes dos descontos de INSS e Imposto de Renda, que saem na 2ª parcela.
          </p>
        </div>

        <form className="flex flex-col gap-[18px] rounded-xl bg-gelo p-6 sm:p-9" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="c13-salario" className="text-sm font-medium">Salário bruto mensal (R$)</label>
            <input id="c13-salario" inputMode="decimal" placeholder="Ex.: 2.500,00" value={salario} onChange={(e) => setSalario(e.target.value)} className="input-site" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="c13-media" className="text-sm font-medium">Média mensal de horas extras, adicionais ou comissões (R$, opcional)</label>
            <input id="c13-media" inputMode="decimal" placeholder="Ex.: 300,00" value={media} onChange={(e) => setMedia(e.target.value)} className="input-site" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="c13-meses" className="text-sm font-medium">Meses trabalhados em 2026 (15 dias ou mais contam como mês)</label>
            <select id="c13-meses" value={meses} onChange={(e) => setMeses(Number(e.target.value))} className="input-site">
              {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                <option key={m} value={m}>
                  {m} {m === 1 ? "mês" : "meses"}
                </option>
              ))}
            </select>
          </div>

          <div role="status" aria-live="polite" className="mt-2 flex flex-col gap-3 rounded-lg bg-noturno p-6 text-gelo">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm text-suave">13º bruto estimado</span>
              <span className="font-title text-2xl font-extrabold text-ouro">{brl(r.total)}</span>
            </div>
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-suave">1ª parcela estimada (até 30/11, sem descontos)</span>
              <span>{brl(r.primeira)}</span>
            </div>
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-suave">2ª parcela bruta estimada (até 18/12)</span>
              <span>{brl(r.segunda)}</span>
            </div>
            {r.total > 0 && r.total <= 5000 && (
              <p className="m-0 border-t border-white/15 pt-3 text-xs text-claro">
                Em 2026, um 13º de até R$ 5.000 em regra fica sem desconto de Imposto de Renda. O INSS continua sendo descontado.
              </p>
            )}
          </div>
          <p className="m-0 text-xs text-texto">Estimativa informativa. O valor exato depende do seu contrato e dos seus holerites.</p>
        </form>
      </div>
    </section>
  );
}
