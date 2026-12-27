// Pátio animado da abertura: planta vista de cima, em unidades do viewBox (800 x 640).
// Aqui fica só a lógica pura (vagas, trajeto, próxima manobra); o DOM fica em Patio.astro.

export const ETAPAS = [
  { id: 'orcamento', nome: 'Orçamento', frase: 'espera aprovação do orçamento' },
  { id: 'peca', nome: 'Esperando peça', frase: 'está esperando peça' },
  { id: 'elevador', nome: 'No elevador', frase: 'está no elevador' },
  { id: 'pronto', nome: 'Pronto', frase: 'já pode ser entregue' },
] as const;

export const VAGAS_POR_ETAPA = 3;
const PISTA_Y = 320;
const RAIO = 40;

export type Pose = { x: number; y: number; giro: number };

/** Etapas 0 e 1 ficam em cima (frente para cima); 2 e 3 embaixo (frente para baixo). */
export function poseDaVaga(etapa: number, vaga: number): Pose {
  const emCima = etapa < 2;
  return { x: 100 + 120 * ((etapa % 2) * VAGAS_POR_ETAPA + vaga), y: emCima ? 145 : 495, giro: emCima ? 0 : 180 };
}

const suave = (t: number) => t * t * (3 - 2 * t);
const mistura = (a: number, b: number, t: number) => a + (b - a) * t;
const menorGiro = (de: number, para: number) => ((((para - de) % 360) + 540) % 360) - 180;

/** Trecho reto até a pista + curva de 90°. s vai de 0 (vaga) a 1 (na pista, virado para o lado). */
function vagaPista(vaga: Pose, pistaX: number, giroPista: number, s: number): Pose {
  const entradaY = PISTA_Y + (vaga.y < PISTA_Y ? -RAIO / 2 : RAIO / 2);
  if (s < 0.5) return { x: vaga.x, y: mistura(vaga.y, entradaY, s * 2), giro: vaga.giro };
  const t = s * 2 - 1;
  const a = (t * Math.PI) / 2;
  return {
    x: mistura(vaga.x, pistaX, 1 - Math.cos(a)),
    y: mistura(entradaY, PISTA_Y, Math.sin(a)),
    giro: vaga.giro + menorGiro(vaga.giro, giroPista) * t,
  };
}

/** Pose do carro na manobra, com p de 0 a 1: sai de ré, segue pela pista e entra de frente.
    `de` nulo = chega da rua, pela esquerda; `para` nulo = vai embora, pela direita. */
export function manobra(de: Pose | null, para: Pose | null, p: number): Pose {
  const inicioX = de?.x ?? -140;
  const fimX = para?.x ?? 940;
  const lado = fimX >= inicioX ? 1 : -1;
  const giroPista = lado * 90;
  // De ré, a traseira vai para o lado oposto ao do destino.
  const saidaX = de ? inicioX - lado * RAIO : inicioX;
  const entradaX = para ? fimX - lado * RAIO : fimX;
  if (de && p < 0.35) return vagaPista(de, saidaX, giroPista, suave(p / 0.35));
  if (para && p > 0.65) return vagaPista(para, entradaX, giroPista, 1 - suave((p - 0.65) / 0.35));
  const ini = de ? 0.35 : 0;
  const fim = para ? 0.65 : 1;
  return { x: mistura(saidaX, entradaX, suave((p - ini) / (fim - ini))), y: PISTA_Y, giro: giroPista };
}

export type Lugar = { etapa: number; vaga: number };

/** Vagas livres de uma etapa. */
export function vagaLivre(lugares: Lugar[], etapa: number): number {
  for (let v = 0; v < VAGAS_POR_ETAPA; v++) {
    if (!lugares.some((l) => l.etapa === etapa && l.vaga === v)) return v;
  }
  return -1;
}
