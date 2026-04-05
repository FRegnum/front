function isNumberToken(part: string): boolean {
    return !isNaN(Number(part)) && part !== '';
}

function isOperatorToken(part: string): boolean {
    return ['+', '-', '*', '/'].includes(part);
}

function performOperation(operator: string, a: number, b: number): number {
    switch (operator) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return a / b;
        default: throw new Error(`Неизвестный оператор: "${operator}"`);
    }
}

//добавляем пробелы между операторами, чтобы не было их "слипания" и убираем скобки для удобства использования стека
function formatExpression(expression: string): string {
    return expression
        .replace(/([+*/-])/g, ' $1 ')
        .replace(/[()]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function calc(expression: string): number {
    const formattedExpression = formatExpression(expression);
    
    //создание стека
    const parts = formattedExpression.split(' ').filter(part => part !== '');
    const stack: number[] = [];

    // начинаем счет справа налево
    for (let i = parts.length - 1; i >= 0; i--) {
        const part = parts[i];

        // проверка на число
        if (isNumberToken(part)) {
            const number = Number(part);
            stack.push(number);
        } else if (isOperatorToken(part)) {
            // проверка на унарный минус
            if (part === '-' && stack.length === 1) {
                const a = stack.pop();
                if (a === undefined) {
                    throw new Error(`Не хватает числа для унарной операции "${part}"`);
                }
                stack.push(-a);
                continue;
            }

            // для бинарных операций
            const a = stack.pop();
            const b = stack.pop();

            // проверка на полноту стека числами
            if (a === undefined || b === undefined) {
                throw new Error(`Не хватает чисел для операции "${part}"`);
            }

            // ыыполнение операции
            const result = performOperation(part, a, b);
            stack.push(result);
        } else {
            throw new Error(`Некорректный символ в выражении: "${part}"`);
        }
    }

    // проверка результата (в стеке должен остаться один элемент)
    if (stack.length !== 1) {
        throw new Error(`Некорректное выражение "${expression}"`);
    }

    return stack[0];
}

// получение выражения из командной строки
const expression = process.argv[2];

if (!expression) {
    console.log("Пример использования калькулятора: node calc.js 'выражение'");
    console.log("Примеры:");
    console.log('  node calc.js "+ 3 4"');
    console.log('  node calc.js "- 5 3"');
    console.log('  node calc.js "- 5"'); // унарный минус
    process.exit(1);
}

try {
    const result = calc(expression);
    console.log(`Выражение: ${expression}`);
    console.log(`Результат: ${result}`);
} catch (error) {
    console.log(`Ошибка: ${(error as Error).message}`);
}