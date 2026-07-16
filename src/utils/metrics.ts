import { Sale } from '../types/sales';

export const calculateTotalSales = (data: Sale[]) => {
    return data.reduce((total: number, item: Sale) => {
        return total + (item.quantity * item.price)
    }, 0);
};

export const calculateAverageTicket = (data: Sale[]) => {
    if (data.length === 0) return 0;
    const total = calculateTotalSales(data);
    return total / data.length;
}

export const calculateTotalProfit = (data: Sale[]) => {
    return data.reduce((total: number, item: Sale) => total + item.profit, 0);
};

export const calculateTotalUnits = (data: Sale[]) => {
    return data.reduce((total: number, item: Sale) => total + item.quantity, 0);
};

export const calculateBestMonth = (data: Sale[]): string => {
    if (data.length === 0) return "N/A";

    const salesByMonth = data.reduce((acc: Record<string, number>, item: Sale) => {
        const month = new Date(item.date).toLocaleString('es-ES', { month: 'long', year: 'numeric' });
        acc[month] = (acc[month] || 0) + (item.quantity * item.price);
        return acc;
    }, {});

    return Object.keys(salesByMonth).reduce((a, b) => salesByMonth[a] > salesByMonth[b] ? a : b);
};

export const filterSalesByPeriod = (data: Sale[], period: string): Sale[] => {
    return data.filter((sale: Sale) => {
        const saleDate = new Date(sale.date);
        const saleMonth = saleDate.getMonth() + 1;
        const saleYear = saleDate.getFullYear();

        if (period === "this_month") {
            return saleMonth === 6 && saleYear === 2026;
        }

        if (period === "past_month") {
            return saleMonth === 5 && saleYear === 2026;
        }

        if (period === "this_three_months") {
            return (saleMonth >= 4 && saleMonth <= 6) && saleYear === 2026;
        }

        return true;
    })
}