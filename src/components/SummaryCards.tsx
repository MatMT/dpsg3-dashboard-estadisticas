import { Sale } from '../types/sales';
import { 
  calculateTotalUnits, 
  calculateAverageTicket, 
  calculateTotalProfit, 
  calculateBestMonth 
} from '../utils/metrics';

interface Props {
  sales: Sale[];
  historicalSales: Sale[];
}

export default function SummaryCards({ sales, historicalSales }: Props) {
  const unitsSold = calculateTotalUnits(sales);
  const totalOrders = sales.length;
  const averageTicket = calculateAverageTicket(sales);
  const estimatedProfit = calculateTotalProfit(sales);
  const bestMonth = calculateBestMonth(historicalSales);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <h2 className="text-sm font-bold text-white uppercase tracking-widest">Historial de Ventas</h2>
        <span className="text-xs text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">
          🏆 Mejor Mes: <span className="capitalize">{bestMonth}</span>
        </span>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-[#1a1d24] rounded-2xl border border-gray-800 p-4 sm:p-5 flex flex-col gap-3">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Unidades Vendidas</p>
          <h4 className="text-2xl sm:text-3xl font-bold text-white">{unitsSold}</h4>
          <p className="text-xs text-gray-500">Artículos despachados</p>
        </div>

        <div className="bg-[#1a1d24] rounded-2xl border border-gray-800 p-4 sm:p-5 flex flex-col gap-3">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Pedidos</p>
          <h4 className="text-2xl sm:text-3xl font-bold text-white">{totalOrders}</h4>
          <p className="text-xs text-gray-500">Transacciones completadas</p>
        </div>

        <div className="bg-[#1a1d24] rounded-2xl border border-gray-800 p-4 sm:p-5 flex flex-col gap-3">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Ticket Promedio</p>
          <h4 className="text-2xl sm:text-3xl font-bold text-white">${averageTicket.toFixed(2)}</h4>
          <p className="text-xs text-gray-500">Promedio por pedido</p>
        </div>

        <div className="bg-[#1a1d24] rounded-2xl border border-gray-800 p-4 sm:p-5 flex flex-col gap-3">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Ganancia Estimada</p>
          <h4 className="text-2xl sm:text-3xl font-bold text-emerald-500">${estimatedProfit.toFixed(2)}</h4>
          <p className="text-xs text-gray-500">Ingresos menos inversiones</p>
        </div>
      </div>
    </section>
  );
}