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