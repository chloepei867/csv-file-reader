export const parseDate = (data) => {
    const dateParts = data.split("/").map((value) => {
        return parseInt(value);
    });
    if (typeof dateParts[0] !== "number" ||
        isNaN(dateParts[0]) ||
        typeof dateParts[1] !== "number" ||
        isNaN(dateParts[1]) ||
        typeof dateParts[2] !== "number" ||
        isNaN(dateParts[2])) {
        throw new Error("Invalid date format");
    }
    return new Date(dateParts[2], dateParts[1] - 1, dateParts[0]);
};
//# sourceMappingURL=utils.js.map