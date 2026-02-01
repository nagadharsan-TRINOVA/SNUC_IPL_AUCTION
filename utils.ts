export const calculateNextBid = (currentBid: number, basePrice: number): number => {
    if (currentBid === 0) return basePrice;
    if (currentBid < 100) return currentBid + 5;
    if (currentBid < 200) return currentBid + 10;
    if (currentBid < 500) return currentBid + 20;
    if (currentBid < 1000) return currentBid + 25;
    return currentBid + 50;
};
