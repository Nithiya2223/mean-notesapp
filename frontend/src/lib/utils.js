export function formatDate(date){
    const dateconst = new Date(date)
    return dateconst.toLocaleDateString("en-US", {
        month: "short",
        date: "numeric",
        year: "numeric"
    })
}