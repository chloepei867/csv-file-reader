export declare abstract class CsvFileReader<T> {
    filename: string;
    data: T[];
    abstract mapRow(row: string[]): T;
    constructor(filename: string);
    read(): void;
}
//# sourceMappingURL=CsvFileReader.d.ts.map