import {test,expect,chromium} from '@playwright/test'
import ExcelUtils from './Utils/ExcelUtils';
import path from 'path';

test.only('excel data driven', async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('upload-download-test/');
    await page.waitForLoadState();
    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloadButton').click();
    const download = await downloadPromise;

        // Define a proper path
    const filePath = path.join(
        process.cwd(),
        'download.xlsx'
    );

    // Save the file
    await download.saveAs(filePath);

    const excelUtils = new ExcelUtils(filePath,"Green");
    const CellCoordinate: any = { row: 0, col: 2 };
    await excelUtils.writeValue(CellCoordinate,"All");

    //await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles(filePath);

    const textAssert = await page.getByRole('row').filter({hasText:'Green'}).locator('#cell-5-undefined').innerText();
    expect (textAssert).toContain('All');
    await page.pause();

    // const workBook = new ExcelJS.Workbook();
    // await workBook.xlsx.readFile('C:/Users/HP/Downloads/download.xlsx');
    // const worksheet: ExcelJS.Worksheet | undefined = workBook.getWorksheet('Sheet1');

    // if (!worksheet) {
    // throw new Error('Sheet1 not found in Excel file');
    // }

    // worksheet.eachRow((row, rowNumber) => {
    // row.eachCell((cell, columnNumber) => {
    //   console.log(cell.value); // value is a property
    // });
    // });


})

// test.only('second test excel', async()=>{
//     const excelWorkBook = new ExcelJS.Workbook();
//     await excelWorkBook.xlsx.readFile('C:/Users/HP/Downloads/download.xlsx');

//     if(!excelWorkBook){
//         throw Error ('Excel not found')
//     }

//     const excelWorkBookSheet = excelWorkBook.getWorksheet('Sheet1');
//     excelWorkBookSheet?.eachRow((row,rowNumber) => {
//         row.eachCell((cell,columnNumber) => {
//             console.log(cell.value);
//         });
//     });
// })
