import { CsvFileReader } from "./CsvFileReader.js";
import { MathchResult } from "./MatchResult.js";
type MatchData = [Date, string, string, number, number, MathchResult, string];
export declare class MatchReader extends CsvFileReader<MatchData> {
    mapRow(row: string[]): MatchData;
}
export {};
//# sourceMappingURL=MatchReader.d.ts.map