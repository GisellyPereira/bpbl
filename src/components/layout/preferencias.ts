export const CHAVE_CONTRASTE = "bpbl:contraste";
export const CHAVE_ZOOM = "bpbl:texto";

export const SCRIPT_ACESSIBILIDADE = `try{var c=localStorage.getItem("${CHAVE_CONTRASTE}");if(c==="alto")document.documentElement.dataset.contraste="alto";var z=parseFloat(localStorage.getItem("${CHAVE_ZOOM}"));if(z&&z!==1)document.documentElement.style.setProperty("--escala-texto",String(z))}catch(e){}`;
