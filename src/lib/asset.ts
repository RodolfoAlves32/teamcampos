/** Caminho de um arquivo de /public respeitando o `base` do Vite (ex.: GitHub Pages em subpasta). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
