"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardViewController = void 0;
const common_1 = require("@nestjs/common");
let DashboardViewController = class DashboardViewController {
    getView(res) {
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
};
exports.DashboardViewController = DashboardViewController;
__decorate([
    (0, common_1.Get)('view'),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DashboardViewController.prototype, "getView", null);
exports.DashboardViewController = DashboardViewController = __decorate([
    (0, common_1.Controller)('dashboard')
], DashboardViewController);
//# sourceMappingURL=dashboard.view.controller.js.map