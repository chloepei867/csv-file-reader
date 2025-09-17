import fs from "fs";
import { MathchResult } from "./MatchResult.js";
import { parseDate } from "./utils.js";
export class CsvFileReader {
    filename;
    data = [];
    constructor(filename) {
        this.filename = filename;
    }
    read() {
        this.data = fs
            .readFileSync(`${this.filename}`, {
            encoding: "utf-8",
        })
            .split("\n")
            .map((row) => {
            return row.split(",");
        })
            .map(this.mapRow);
    }
}
//# sourceMappingURL=CsvFileReader.js.map