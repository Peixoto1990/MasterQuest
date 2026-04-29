const isValidQuestion = (lastDate?: string | null): boolean => {
    if (!lastDate) return true;

    const currentDate = new Date();
    const oldDate = new Date(lastDate);

    if (isNaN(oldDate.getTime())) return false;

    return ((currentDate.getFullYear() - oldDate.getFullYear()) * 12) + (currentDate.getMonth() - oldDate.getMonth()) > 5;
}

export { isValidQuestion };