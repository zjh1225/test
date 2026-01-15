const date = new Date();
export function dataToStr() {
    return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
}