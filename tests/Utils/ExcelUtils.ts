import ExcelJS from 'exceljs'

class ExcelUtils {

    private filePath;
    private expectedValue;
    private workBook: ExcelJS.Workbook;
    private CellCoordinate: any = { row: -1, col: -1 };

    constructor(filePath: string, expectedValue: string) {
        this.filePath = filePath; //'C:/Users/HP/Downloads/download.xlsx'
        this.expectedValue = expectedValue;
        this.workBook = new ExcelJS.Workbook();
    }


    async writeValue(valueCordToUpdate: any, replaceText: string) {
        const valueCord: any = await this.readValueReturnCord();
        const worksheet = this.workBook.getWorksheet('Sheet1');
        if (!worksheet) {
            throw new Error('Worksheet Sheet1 not found');
        }

        if (valueCord.row === -1 || valueCord.col === -1) {
            throw new Error(`Value "${this.expectedValue}" not found in sheet`);
        }

        const cell = worksheet?.getCell(valueCord.row + valueCordToUpdate.row, valueCord.col + valueCordToUpdate.col);

        if (!cell) {
            throw Error('No value present');
        }
        console.log(cell.value);
        cell.value = replaceText;
        console.log(cell.value);
        await this.workBook.xlsx.writeFile(this.filePath);
    }

    private async readValueReturnCord() {
        await this.workBook.xlsx.readFile(this.filePath);
        const worksheet = this.workBook.getWorksheet('Sheet1');
        worksheet?.eachRow((row, rowNumber) => {
            row.eachCell((cell, colNumber) => {
                if (cell.value === this.expectedValue) {
                    this.CellCoordinate.row = rowNumber;
                    this.CellCoordinate.col = colNumber;

                    console.log("Console reading cords")
                    console.log(this.CellCoordinate.row)
                    console.log(this.CellCoordinate.col)

                }
            })
        })
        return this.CellCoordinate;
    }
}

export default ExcelUtils;