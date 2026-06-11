class CalculatorPage {

    get number2() {
        return $('id:calculator.currencyconverter.tipcalculator.unitconverter:id/btn_num2');
    }

    get number3() {
        return $('id:calculator.currencyconverter.tipcalculator.unitconverter:id/btn_num3');
    }

    get number4() {
        return $('id:calculator.currencyconverter.tipcalculator.unitconverter:id/btn_num4');
    }

    get number5() {
        return $('id:calculator.currencyconverter.tipcalculator.unitconverter:id/btn_num5');
    }

    get plusButton() {
        return $('id:calculator.currencyconverter.tipcalculator.unitconverter:id/btn_plus');
    }

    get multiplyButton() {
        return $('id:calculator.currencyconverter.tipcalculator.unitconverter:id/btn_mul');
    }

    get resultButton() {
        return $('id:calculator.currencyconverter.tipcalculator.unitconverter:id/btn_result');
    }

    get clearButton() {
        return $('id:calculator.currencyconverter.tipcalculator.unitconverter:id/btn_clear');
    }

    get resultText() {
        return $('id:calculator.currencyconverter.tipcalculator.unitconverter:id/tvResult');
    }

    async clearCalculator() {
        return $('id:calculator.currencyconverter.tipcalculator.unitconverter:id/calEdit')
    }

    async calculateAddition() {
        await this.number2.click();
        await this.plusButton.click();
        await this.number3.click();
        await this.resultButton.click();
        await browser.pause(500);
    }

    async calculateMultiplication() {
        await this.number4.click();
        await this.multiplyButton.click();
        await this.number5.click();
        await this.resultButton.click();
        await browser.pause(500);
    }
}

export default new CalculatorPage();