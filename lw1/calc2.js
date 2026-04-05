"use strict";
function isNumberToken(part) {
    return !isNaN(Number(part)) && part !== '';
}
function isOperatorToken(part) {
    return ['+', '-', '*', '/'].includes(part);
}
function performOperation(operator, a, b) {
    switch (operator) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return a / b;
        default: throw new Error("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440: \"".concat(operator, "\""));
    }
}
//добавляем пробелы между операторами, чтобы не было их "слипания" и убираем скобки для удобства использования стека
function formatExpression(expression) {
    return expression
        .replace(/([+*/-])/g, ' $1 ')
        .replace(/[()]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}
function calc(expression) {
    var formattedExpression = formatExpression(expression);
    //создание стека
    var parts = formattedExpression.split(' ').filter(function (part) { return part !== ''; });
    var stack = [];
    // начинаем счет справа налево
    for (var i = parts.length - 1; i >= 0; i--) {
        var part = parts[i];
        // проверка на число
        if (isNumberToken(part)) {
            var number = Number(part);
            stack.push(number);
        }
        else if (isOperatorToken(part)) {
            // проверка на унарный минус
            if (part === '-' && stack.length === 1) {
                var a_1 = stack.pop();
                if (a_1 === undefined) {
                    throw new Error("\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u0447\u0438\u0441\u043B\u0430 \u0434\u043B\u044F \u0443\u043D\u0430\u0440\u043D\u043E\u0439 \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438 \"".concat(part, "\""));
                }
                stack.push(-a_1);
                continue;
            }
            // для бинарных операций
            var a = stack.pop();
            var b = stack.pop();
            // проверка на полноту стека числами
            if (a === undefined || b === undefined) {
                throw new Error("\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u0447\u0438\u0441\u0435\u043B \u0434\u043B\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u0438 \"".concat(part, "\""));
            }
            // ыыполнение операции
            var result = performOperation(part, a, b);
            stack.push(result);
        }
        else {
            throw new Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u0441\u0438\u043C\u0432\u043E\u043B \u0432 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0438: \"".concat(part, "\""));
        }
    }
    // проверка результата (в стеке должен остаться один элемент)
    if (stack.length !== 1) {
        throw new Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u043E\u0435 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \"".concat(expression, "\""));
    }
    return stack[0];
}
// получение выражения из командной строки
var expression = process.argv[2];
if (!expression) {
    console.log("Пример использования калькулятора: node calc.js 'выражение'");
    console.log("Примеры:");
    console.log('  node calc.js "+ 3 4"');
    console.log('  node calc.js "- 5 3"');
    console.log('  node calc.js "- 5"'); // унарный минус
    process.exit(1);
}
try {
    var result = calc(expression);
    console.log("\u0412\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435: ".concat(expression));
    console.log("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442: ".concat(result));
}
catch (error) {
    console.log("\u041E\u0448\u0438\u0431\u043A\u0430: ".concat(error.message));
}
