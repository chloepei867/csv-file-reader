import { CsvFileReader } from "./CsvFileReader.js";
import { parseDate } from "./utils.js";
import { MathchResult } from "./MatchResult.js";
import { MatchReader } from "./MatchReader.js";
//preprocess csv file
const reader = new MatchReader("./football.csv");
reader.read();
//return the number of matches that "team" won.
const matchWonByTeam = (team) => {
    return reader.data.filter((match) => {
        return ((match[1] === team && match[5] === MathchResult.HomeWin) ||
            (match[2] === team && match[5] === MathchResult.AwayWin));
    }).length;
};
//report tht "team"'s statistics
const reportTeam = (team) => {
    console.log(`${team} won ${matchWonByTeam(team)} games!`);
};
reportTeam("Man United");
reportTeam("Liverpool");
//# sourceMappingURL=index.js.map