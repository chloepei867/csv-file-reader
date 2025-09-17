import { CsvFileReader } from "./CsvFileReader.js";
import { MathchResult } from "./MatchResult.js";
import { parseDate } from "./utils.js";

type MatchData = [Date, string, string, number, number, MathchResult, string];

export class MatchReader extends CsvFileReader<MatchData> {
  mapRow(row: string[]): MatchData {
    return [
      parseDate(row[0]!),
      row[1]!,
      row[2]!,
      parseInt(row[3]!),
      parseInt(row[4]!),
      row[5] as MathchResult,
      row[6]!,
    ];
  }
}
