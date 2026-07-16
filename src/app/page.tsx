"use client";
import { useState, useMemo } from "react";
import salesData from "../data/sales_formatted.json";
import { Sale } from "../types/sales";
import { filterSalesByPeriod } from "../utils/metrics";
import PeriodSelector from "../components/PeriodSelector";
import SummaryCards from "../components/SummaryCards";
import SalesTable from "../components/SalesTable";

export default function Home() {
  // 1. Selected period state
  const [period, setPeriod] = useState<string>("30days");
  const sales: Sale[] = salesData;

  const filteredSales = useMemo(() => {
    return filterSalesByPeriod(sales, period);
  }, [period, sales]);

  return (
    <div className="min-h-screen bg-[#0f1115] text-white p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-white">
            Rendimiento Financiero
          </h1>
          <p className="text-gray-400">
            Análisis del historial de ventas y métricas.
          </p>
        </div>

        {/* Contenido */}
        <div className="flex flex-col gap-6">
          {/* Period Selector */}
          <div className="bg-[#1a1d24] border border-gray-800 p-3 sm:p-3.5 rounded-2xl shadow-sm">
            <PeriodSelector period={period} setPeriod={setPeriod} />
          </div>

          <SummaryCards sales={filteredSales} historicalSales={sales} />

          <SalesTable sales={filteredSales} />
        </div>
      </div>
    </div>
  );
}
