import { Controller, Get, Param, ParseIntPipe, Res } from '@nestjs/common';
import type { Response } from 'express';
import { AnexosService } from './anexos.service';

@Controller()
export class AnexosViewerController {
  constructor(private readonly service: AnexosService) {}

  // Atalho amigável: /ordens/:osId/anexos/:id/view → redireciona para o viewer por id do anexo
  @Get('ordens/:osId/anexos/:id/view')
  async viewRedirect(
    @Param('osId', ParseIntPipe) osId: number,
    @Param('id', ParseIntPipe) id: number,
    @Res() res: Response,
  ) {
    // valida se pertence à OS (reutiliza validação do service)
    await this.service.getFile(osId, id);
    return res.redirect(`/viewer/anexos/${id}`);
  }

  // Viewer dedicado com PDF.js
  @Get('viewer/anexos/:id')
  async viewerById(
    @Param('id', ParseIntPipe) id: number,
    @Res() res: Response,
  ) {
    // pega metadados e caminho físico; não precisamos do abs aqui
    const { anexo } = await this.service.getFileForViewer(id);

    // caminho salvo no banco é algo como: "uploads/anexos/<codigo_os>/<arquivo>.pdf"
    // nossa rota estática mapeia "/files" → "uploads", então:
    const publicUrl = '/' + anexo.caminho.replace(/^uploads\//, 'files/');

    // HTML mínimo com PDF.js (CDN) + toolbar simples
    const html = `<!doctype html>
<html lang="pt-br">
<head>
  <meta charset="utf-8" />
  <title>Viewer — ${anexo.nome_arquivo}</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    html, body { margin:0; height:100%; font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif; background:#0b0d12; color:#e5e7eb; }
    .toolbar { display:flex; gap:.5rem; align-items:center; padding:.6rem .8rem; background:#111827; border-bottom:1px solid #1f2937; position:sticky; top:0; z-index:10; }
    .btn { background:#1f2937; border:1px solid #374151; color:#e5e7eb; padding:.4rem .7rem; border-radius:.5rem; cursor:pointer; }
    .btn:disabled { opacity:.5; cursor:not-allowed; }
    #pageInfo { min-width:8ch; text-align:center; }
    #viewer { height: calc(100vh - 54px); overflow:auto; display:flex; justify-content:center; }
    canvas { background:#111; margin: 1rem auto; box-shadow: 0 10px 30px rgba(0,0,0,.5); }
    .title { flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; color:#9ca3af; }
  </style>
  <!-- PDF.js via CDN -->
  <script src="https://cdn.jsdelivr.net/npm/pdfjs-dist@4.6.82/build/pdf.min.js"></script>
</head>
<body>
  <div class="toolbar">
    <span class="title" title="${anexo.nome_arquivo}">${anexo.nome_arquivo}</span>
    <button id="prev" class="btn">&larr; Página</button>
    <span id="pageInfo">1 / ?</span>
    <button id="next" class="btn">Página &rarr;</button>
    <button id="zoomOut" class="btn">-</button>
    <button id="zoomIn" class="btn">+</button>
    <a class="btn" href="${publicUrl}" target="_blank" rel="noopener">Abrir arquivo</a>
    <a class="btn" href="${publicUrl}" download>Download</a>
  </div>
  <div id="viewer"><canvas id="pdfCanvas"></canvas></div>

  <script>
    // Config PDF.js
    // (worker de mesma versão no CDN)
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.6.82/build/pdf.worker.min.js';

    const url = ${JSON.stringify(publicUrl)};
    const canvas = document.getElementById('pdfCanvas');
    const ctx = canvas.getContext('2d');
    let pdfDoc = null, pageNum = 1, scale = 1.2, rendering = false, pending = null;

    function renderPage(num) {
      rendering = true;
      pdfDoc.getPage(num).then(page => {
        const viewport = page.getViewport({ scale });
        const ratio = window.devicePixelRatio || 1;
        canvas.width = viewport.width * ratio;
        canvas.height = viewport.height * ratio;
        canvas.style.width = viewport.width + 'px';
        canvas.style.height = viewport.height + 'px';

        const renderContext = {
          canvasContext: ctx,
          viewport,
          transform: [ratio, 0, 0, ratio, 0, 0]
        };
        const renderTask = page.render(renderContext);
        renderTask.promise.then(() => {
          rendering = false;
          document.getElementById('pageInfo').textContent = pageNum + ' / ' + pdfDoc.numPages;
          if (pending !== null) {
            const to = pending; pending = null; renderPage(to);
          }
        });
      });
    }

    function queueRender(num) {
      if (rendering) { pending = num; } else { renderPage(num); }
    }

    function onPrev() { if (pageNum <= 1) return; pageNum--; queueRender(pageNum); }
    function onNext() { if (pageNum >= pdfDoc.numPages) return; pageNum++; queueRender(pageNum); }
    function onZoomIn() { scale = Math.min(scale + 0.2, 5); queueRender(pageNum); }
    function onZoomOut() { scale = Math.max(scale - 0.2, 0.3); queueRender(pageNum); }

    document.getElementById('prev').addEventListener('click', onPrev);
    document.getElementById('next').addEventListener('click', onNext);
    document.getElementById('zoomIn').addEventListener('click', onZoomIn);
    document.getElementById('zoomOut').addEventListener('click', onZoomOut);

    pdfjsLib.getDocument({ url }).promise.then(doc => {
      pdfDoc = doc;
      renderPage(pageNum);
    }).catch(err => {
      alert('Falha ao abrir PDF: ' + err.message);
    });

    // re-render ao redimensionar
    window.addEventListener('resize', () => queueRender(pageNum));
  </script>
</body>
</html>`;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.send(html);
  }
}
