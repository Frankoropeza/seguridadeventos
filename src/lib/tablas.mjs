// Sätteri crea una instancia por documento y visita los elementos en orden.
export function tablasDesplazables() {
  let seccion = '';
  let numero = 0;
  return {
    name: 'tablas-desplazables',
    element: {
      filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'table'],
      visit(node, ctx) {
        if (node.tagName !== 'table') {
          seccion = ctx.textContent(node);
          return;
        }
        numero++;
        const nombre = seccion ? `Tabla ${numero}. ${seccion}` : `Tabla ${numero}`;
        ctx.wrapNode(node, {
          type: 'element',
          tagName: 'div',
          properties: {
            className: ['tabla-desplazable'],
            role: 'region',
            tabIndex: 0,
            ariaLabel: nombre,
          },
          children: [],
        });
      },
    },
  };
}
