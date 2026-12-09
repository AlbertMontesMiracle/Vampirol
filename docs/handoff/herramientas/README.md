# Herramientas usadas para generar y editar los documentos

Scripts de Node.js que se usaron (fuera del repositorio, en una carpeta temporal) para generar y parchear los documentos de la entrega. Se guardan aquí para no perderlos. Ninguno contiene credenciales. Las rutas internas son absolutas y apuntan a la carpeta temporal original: **hay que ajustarlas** al ejecutarlos en otro equipo.

| Fichero | Para qué sirve |
|---|---|
| `gen.js` | Genera el Word de la 3ª parte (apartados 9 a 12) con la librería `docx@8`. |
| `render.js` | Convierte diagramas PlantUML a PNG mediante el servicio Kroki. |
| `editdoc.js` | Parchea una tabla de un docx existente y la marca en amarillo (técnica con JSZip). |
| `final.js` | Parchea el Word final de `docs/entregues/Entrega_4` (marcado en amarillo, nuevos apartados 13 a 16). Lee una copia limpia del docx y escribe el del repositorio. |
| `dump.js` | Vuelca la estructura de un docx (estilos, resaltados, imágenes, filas de tabla) a un texto. |
| `peek2.js` | Muestra el XML de párrafos y estilos concretos de un docx. |
| `gen_pptx.js` | Genera `docs/entregues/Entrega_4/Presentacio_Vampirol.pptx` con `pptxgenjs`. |
| `package.json` | Dependencias necesarias. |

## Cómo usarlos

```bash
npm install docx@8 jszip pptxgenjs pdf-parse@1.1.1
node dump.js <ruta.docx> <salida.txt>
node gen_pptx.js
```

Técnica de edición de un docx sin romper su formato: abrir el docx como zip (JSZip), localizar el párrafo o la tabla en `word/document.xml`, reescribir el `<w:r>` conservando su `<w:rPr>`, e insertar `<w:highlight w:val="yellow"/>` en el lugar correcto del `rPr`. Guardar siempre en un fichero nuevo o con copia de seguridad. Para que Word regenere el índice, se puede añadir `<w:updateFields w:val="true"/>` a `word/settings.xml`.
