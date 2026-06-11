import { expect } from '@wdio/globals';
import CalculatorPage from '../pageobjects/calculator.page';

describe('Calculator tests', () => {

    beforeEach(async () => {
        await CalculatorPage.clearCalculator();
    });

    it('Should calculate 2 + 3 = 5', async () => {
        await CalculatorPage.calculateAddition();

        await expect(
            CalculatorPage.resultText
        ).toHaveText('= 5');
    });

    it('Should calculate 4 x 5 = 20', async () => {
        await CalculatorPage.calculateMultiplication();

        await expect(
            CalculatorPage.resultText
        ).toHaveText('= 20');
    });

});