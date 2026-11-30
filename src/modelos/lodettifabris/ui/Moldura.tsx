import type { Imagem } from "@/conteudo/schema";
import { Figura } from "@/ui/Figura";
import { Parallax } from "@/ui/Parallax";

type MolduraProps = {
  imagem: Imagem;
  sizes: string;
  /** Proporção e largura da moldura (aspect-[4/5], w-full…). */
  className?: string;
  amplitude?: number;
  posicao?: string;
};

/**
 * Foto em moldura reta, sem borda nem canto, com parallax vertical suave e
 * zoom de 3% no hover, sempre dentro de overflow-hidden.
 */
export function Moldura({
  imagem,
  sizes,
  className = "",
  amplitude = 5,
  posicao = "object-center",
}: MolduraProps) {
  return (
    <Parallax amplitude={amplitude} className={`group relative overflow-hidden ${className}`}>
      <Figura
        imagem={imagem}
        sizes={sizes}
        className={`transition-[scale] duration-600 ease-out group-hover:scale-[1.03] ${posicao}`}
      />
    </Parallax>
  );
}
