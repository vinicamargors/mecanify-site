import { describe, expect, it } from 'vitest';
import { ETAPAS, VAGAS_POR_ETAPA, manobra, poseDaVaga, vagaLivre } from '../../src/components/home/patio';

const mesmoGiro = (a: number, b: number) => Math.abs(((((a - b) % 360) + 540) % 360) - 180);

describe('pátio', () => {
  it('toda manobra começa e termina na vaga, sem salto no caminho', () => {
    for (let etapa = 0; etapa < ETAPAS.length - 1; etapa++) {
      for (let a = 0; a < VAGAS_POR_ETAPA; a++) {
        for (let b = 0; b < VAGAS_POR_ETAPA; b++) {
          const de = poseDaVaga(etapa, a);
          const para = poseDaVaga(etapa + 1, b);
          let ant = manobra(de, para, 0);
          expect([ant.x, ant.y]).toEqual([de.x, de.y]);
          for (let i = 1; i <= 400; i++) {
            const p = manobra(de, para, i / 400);
            expect(Math.hypot(p.x - ant.x, p.y - ant.y)).toBeLessThan(15);
            expect(mesmoGiro(p.giro, ant.giro)).toBeLessThan(5);
            ant = p;
          }
          expect(ant.x).toBeCloseTo(para.x);
          expect(ant.y).toBeCloseTo(para.y);
          expect(mesmoGiro(ant.giro, para.giro)).toBeCloseTo(0);
        }
      }
    }
  });

  it('acha a primeira vaga livre e avisa quando lotou', () => {
    expect(vagaLivre([{ etapa: 1, vaga: 0 }], 1)).toBe(1);
    expect(vagaLivre([0, 1, 2].map((vaga) => ({ etapa: 1, vaga })), 1)).toBe(-1);
  });
});
