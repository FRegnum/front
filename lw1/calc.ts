function calc(expression: string): number {

    //добавляем пробелы между операторами, чтобы не было их "слипания" и убираем скобки для удобства использования стека
    const DelBeckers = expression.replace(/([+*/-])/g, ' $1 ').replace(/[()]/g, ' ').replace(/\s+/g, ' ').trim();

    //создание стека
    const parts = DelBeckers.split(' ').filter(part => part !=='');
    const stack:number[] = [];

    //начинаем счет справо налево
    for (let i = parts.length - 1; i >= 0; i--) {
        const part = parts[i];

        //проверка на число
        if(!isNaN(Number(part)) && part !== '') {
            const number = Number(part);
            stack.push(number);
            console.log(`Добавили число: ${number} в стек`);
        }  else {
            const a = stack.pop();
            const b = stack.pop();

            //проверка на полноту стека числами
            if ( a === undefined || b === undefined) {
                throw new Error("Не хватает чисел для операции");
            }

            console.log(`Операция: ${a} ${part} ${b}`);

            //выполнение операции
            let result: number;

            switch (part) {
                case '+': result = a + b; break;
                case '-': result = a - b; break;
                case '*': result = a * b; break;
                case '/': result = a / b; break;
                default: throw new Error(`Неизвестный оператор: ${part}`);
            }

            console.log(`Результат: ${result}`);
            stack.push(result);
        }

        console.log("Стек:", stack);
    }

    //проверка результата(в стеке должен остаться один элемент)
    if (stack.length !==1) {
        throw new Error("Некоректное выражение");
    }

    return stack[0];
}

const expression = process.argv[2];

//получание выражение путем ввода из командной строки
if (!expression) {
    console.log("Пример использования калькулятора: node calc.js 'выражение'");
    process.exit(1);
}

try {
    const result = calc(expression);
    console.log(`Выражение: ${expression}`);
    console.log(`Результат: ${result}`);
} catch (error) {
    console.log(`Ошибка: ${error.message}`);
}