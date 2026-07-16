"use client";
import { useState } from "react";
import { Sale } from "../types/sales";

interface Props {
  sales: Sale[];
}

export default function SalesTable({ sales }: Props) {
  const [order, setOrder] = useState<"asc" | "desc">("desc");

  const sortedSales = [...sales].sort((a, b) => {
    if (order === "asc") return a.profit - b.profit;
    return b.profit - a.profit;
  });

  const toggleOrder = () => {
    setOrder(order === "asc" ? "desc" : "asc");
  };

  return (
    <div className="bg-[#1a1d24] rounded-2xl border border-gray-800 p-5 shadow-sm flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-white">Detalle de Ventas</h3>
        <button
          onClick={toggleOrder}
          className="text-xs bg-blue-500/10 text-blue-400 px-3 py-1.5 rounded-lg hover:bg-blue-500/20 transition-colors"
        >
          Ordenar por Ganancia (
          {order === "asc" ? "Menor a Mayor" : "Mayor a Menor"})
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-800 text-xs font-semibold text-gray-400 uppercase">
              <th className="py-3 px-4">Fecha</th>
              <th className="py-3 px-4">Producto</th>
              <th className="py-3 px-4 text-right">Cant.</th>
              <th className="py-3 px-4 text-right">Precio Unit.</th>
              <th className="py-3 px-4 text-right">Ganancia</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {sortedSales.map((sale) => (
              <tr
                key={sale.id}
                className="border-b border-gray-800/50 hover:bg-white/5 transition-colors"
              >
                <td className="py-3 px-4 text-gray-300">
                  {new Date(sale.date).toLocaleDateString("es-ES")}
                </td>
                <td className="py-3 px-4">
                  <p className="font-semibold text-white">{sale.product}</p>
                  <p className="text-xs text-gray-500">{sale.category}</p>
                </td>
                <td className="py-3 px-4 text-right font-medium text-gray-300">
                  {sale.quantity}
                </td>
                <td className="py-3 px-4 text-right text-gray-300">
                  ${sale.price.toFixed(2)}
                </td>
                <td className="py-3 px-4 text-right font-bold text-emerald-500">
                  ${sale.profit.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {sortedSales.length === 0 && (
          <p className="text-center text-gray-500 py-6 text-sm">
            No hay ventas en este período.
          </p>
        )}
      </div>
    </div>
  );
}
