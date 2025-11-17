import { Controller, Get, Res } from '@nestjs/common';
import { Response } from 'express';

@Controller('dashboard')
export class DashboardViewController {
  @Get('view')
  getView(@Res() res: Response) {
    res.type('html').send(`
<!DOCTYPE html>
<html>
<head>
  <title>Dashboard</title>
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body style="font-family: sans-serif; margin: 40px;">
  <h1>Resumo do Sistema</h1>
  <canvas id="chart1" width="400" height="200"></canvas>
  <script>
    async function loadData() {
      const resp = await fetch('/dashboard/resumo');
      const data = await resp.json();

      new Chart(document.getElementById('chart1'), {
        type: 'bar',
        data: {
          labels: ['Ordens Totais', 'Abertas', 'Concluídas', 'Custos (R$)', 'Equipamentos', 'Ciclos Ativos'],
          datasets: [{
            label: 'Resumo',
            data: [
              data.ordens_total,
              data.ordens_abertas,
              data.ordens_concluidas,
              data.custos_total,
              data.equipamentos,
              data.ciclos_ativos
            ],
            backgroundColor: 'rgba(54, 162, 235, 0.6)'
          }]
        }
      });
    }
    loadData();
  </script>
</body>
</html>
    `);
  }
}
