import {test,expect,chromium} from '@playwright/test'

test('Calendar selection test', async()=>{
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    const dateToSelect = new Date(2024, 0, 17);
    console.log(dateToSelect.toDateString());

    const adate = dateToSelect.getDate().toString();
    const amonth = dateToSelect.getMonth();
    const monthName = dateToSelect.toLocaleString('en-GB', {
    month: 'long'
    });
    const ayear = dateToSelect.getFullYear().toString();
    console.log(adate,amonth,ayear);
    const acalendarDate = [amonth+1,adate,ayear];

    await page.goto("seleniumPractise/#/offers");
    await page.waitForLoadState();


    const clear = page.locator('.react-date-picker__clear-button');
    const calIcon = page.locator('.react-date-picker__calendar-button');
    const calView = page.locator('div.react-calendar');

    const yearSelect = page.locator('.react-calendar__navigation__label');
    const year = page.getByRole('button',{name:ayear});
    const month = page.locator('button.react-calendar__year-view__months__month');

    const selectedDate = page.locator('input.react-date-picker__inputGroup__input');

    const date = page.getByRole('button', { name: monthName+" "+adate+", "+ayear});
    await clear.click();
    await calIcon.click();
    await calView.waitFor();

    await yearSelect.click();
    await yearSelect.click();
    await year.click();
    await month.nth(amonth).click();
    await date.click();

    //await selectedDate.first().waitFor();
    //await page.pause();
    const count = await selectedDate.count();
    console.log(count);
    for(let i=0;i<count;i++){
        console.log(await selectedDate.nth(i).inputValue()+" ---- "+acalendarDate[i].toString());

        expect (await selectedDate.nth(i).inputValue()).toContain(acalendarDate[i].toString());
    }

    
})