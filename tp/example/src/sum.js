export const smallNumbersSum = (a, b) => {
    if(a < 0 || b < 0 || a > 9 || b > 9){
        throw new Error("not small numbers")
    }
    return a + b
}

export const sum = (a, b) => {
    return smallNumbersSum(a, b)
}

function addition(a, b){
    const aExploded = explodeNumber(a)
    const bExploded = explodeNumber(b)

    const shorter = a.length > b.length ? aExploded : bExploded; 
    const longer = a.length > b.length ? bExploded : aExploded;

    console.log("short, long", shorter, longer)

    let retenue = 0;

    let res = longer.reduce((sum, numA, i) => {
        const shortValue = shorter[i] || 0
        const newVal = (shortValue + numA + retenue) % 10
        retenue = (shortValue + numA + retenue) > 9 ? 1 : 0
        console.log('add', shortValue, numA, newVal, retenue)
        return newVal + sum
    }
    , '')

    return res
}
