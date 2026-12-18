export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
