type MarcadorPaginaProps = {
  rotulo: string;
};

export function MarcadorPagina({ rotulo }: MarcadorPaginaProps) {
  return (
    <div
      aria-hidden="true"
      className="flex min-h-[122px] w-[53px] justify-center bg-vinho pt-[30px] pb-[36px] [clip-path:polygon(0_0,100%_0,100%_calc(100%-12px),50%_100%,0_calc(100%-12px))]"
    >
      <span className="font-titulo text-base italic leading-[0.875rem] whitespace-nowrap text-white [writing-mode:vertical-rl]">
        {rotulo}
      </span>
    </div>
  );
}
