interface PeriodSelectorProps {
  period: string;
  setPeriod: (period: string) => void;
}

export default function PeriodSelector({
  period,
  setPeriod,
}: PeriodSelectorProps) {
    return (
        <div className="flex items-center justify-end mb-6">
            <div className="flex items-center gap-2 bg-muted/10 px-3 py-1.5 rounded-xl border border-border/60 shrink-0 w-full sm:w-auto justify-between sm:justify-start">
                <span className="text-xs font-bold text-gray-400 whitespace-nowrap">
                    Periodo
                </span>
                <select
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                    className="bg-transparent text-xs font-black text-white focus:outline-none cursor-pointer pr-4 py-0.5 w-full sm:w-auto"
                >
                    <option value="this_month" className="bg-[#0f1115]">
                        Este Mes
                    </option>
                    <option value="past_month" className="bg-[#0f1115]">
                        Mes Pasado
                    </option>
                    <option value="this_three_months" className="bg-[#0f1115]">
                        Este Trimestre
                    </option>
                    <option value="historical" className="bg-[#0f1115]">
                        Histórico
                    </option>
                </select>
            </div>
        </div>
    );
}
