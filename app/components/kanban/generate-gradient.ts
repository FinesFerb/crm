export const generateColumnStyle = (index: number, total = 1, isDark: boolean) => {
    const intensity = 100 - (index / (total - 1)) * 50
    if (isDark) return { 'backgroundColor': `hsla(280, 52%, ${intensity}%, 30%)` }
    else return { 'backgroundColor': `hsla(80, 52%, ${intensity - 20}%, 30%)` }
}