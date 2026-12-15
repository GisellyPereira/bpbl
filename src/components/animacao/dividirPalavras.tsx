import { Children, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";

type Contador = { i: number };

export function dividirPalavras(no: ReactNode, contador: Contador = { i: 0 }): ReactNode {
  if (typeof no === "string") {
    return no.split(/(\s+)/).map((parte, k) => {
      if (!parte || /^\s+$/.test(parte)) return parte;
      const i = contador.i++;
      return (
        <span key={`${i}-${k}`} className="palavra">
          <span style={{ "--i": i } as CSSProperties}>{parte}</span>
        </span>
      );
    });
  }

  if (Array.isArray(no)) {
    return Children.map(no, (filho) => dividirPalavras(filho, contador));
  }

  if (isValidElement<{ children?: ReactNode }>(no) && no.props.children !== undefined) {
    return cloneElement(no as ReactElement<{ children?: ReactNode }>, {
      children: dividirPalavras(no.props.children, contador),
    });
  }

  return no;
}
