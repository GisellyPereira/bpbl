export function semQuebrarHifen(texto: string) {
  return texto.split(/(\S*-\S*)/).map((parte, indice) =>
    parte.includes("-") ? (
      <span key={indice} className="whitespace-nowrap">
        {parte}
      </span>
    ) : (
      parte
    ),
  );
}
