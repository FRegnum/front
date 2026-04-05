function calc(expression) {
    //добавляем пробелы между операторами, чтобы не было их "слипания" и убираем скобки для удобства использования стека
    var DelBeckers = expression.replace(/([+*/-])/g, ' $1 ').replace(/[()]/g, ' ').replace(/\s+/g, ' ').trim();
    //создание стека
    var parts = DelBeckers.split(' ').filter(function (part) { return part !== ''; });
    var stack = [];
    //начинаем счет справо налево
    for (var i = parts.length - 1; i >= 0; i--) {
        var part = parts[i];
        //проверка на число
        if (!isNaN(Number(part)) && part !== '') {
            var number = Number(part);
            stack.push(number);
            console.log("\u0414\u043E\u0431\u0430\u0432\u0438\u043B\u0438 \u0447\u0438\u0441\u043B\u043E: ".concat(number, " \u0432 \u0441\u0442\u0435\u043A"));
        }
        else {
            var a = stack.pop();
            var b = stack.pop();
            //проверка на полноту стека числами
            if (a === undefined || b === undefined) {
                throw new Error("Не хватает чисел для операции");
            }
            console.log("\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u044F: ".concat(a, " ").concat(part, " ").concat(b));
            //выполнение операции
            var result = void 0;
            switch (part) {
                case '+':
                    result = a + b;
                    break;
                case '-':
                    result = a - b;
                    break;
                case '*':
                    result = a * b;
                    break;
                case '/':
                    result = a / b;
                    break;
                default: throw new Error("\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044B\u0439 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440: ".concat(part));
            }
            console.log("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442: ".concat(result));
            stack.push(result);
        }
        console.log("Стек:", stack);
    }
    //проверка результата(в стеке должен остаться один элемент)
    if (stack.length !== 1) {
        throw new Error("Некоректное выражение");
    }
    return stack[0];
}
var expression = process.argv[2];
//получание выражение путем ввода из командной строки
if (!expression) {
    console.log("Пример использования калькулятора: node calc.js 'выражение'");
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
