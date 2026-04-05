"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var functions = require("./functions");
// Генератор ID
var generateId = function () { return "id-".concat(Date.now(), "-").concat(Math.random().toString(36).substr(2, 9)); };
// Создаем тестовые данные
console.log('=== СОЗДАЕМ ТЕСТОВЫЕ ДАННЫЕ ===\n');
var textElement = {
    id: generateId(),
    type: 'text',
    content: 'Hello World',
    fontSize: 16,
    fontFamily: 'Arial',
    color: '#000000',
    x: 100,
    y: 100,
    width: 200,
    height: 100
};
var imageElement = {
    id: generateId(),
    type: 'image',
    src: 'image.jpg',
    x: 300,
    y: 200,
    width: 400,
    height: 300
};
var slide1 = {
    id: generateId(),
    background: { type: 'solid', color: '#ffffff' },
    elements: [textElement]
};
var slide2 = {
    id: generateId(),
    background: { type: 'image', src: 'bg.jpg' },
    elements: [imageElement]
};
var presentation = {
    title: 'Моя презентация',
    slides: [slide1, slide2]
};
console.log('Начальная презентация:');
console.log(JSON.stringify(presentation, null, 2));
console.log('\n---\n');
// Тестируем каждую функцию
console.log('=== ТЕСТИРУЕМ ФУНКЦИИ ===\n');
// 1. Изменение названия
console.log('1. Изменяем название презентации:');
var presentation1 = functions.changePresentationTitle(presentation, 'Новое название');
console.log("\u0421\u0442\u0430\u0440\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435: \"".concat(presentation.title, "\""));
console.log("\u041D\u043E\u0432\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435: \"".concat(presentation1.title, "\""));
console.log("\u0418\u0437\u043C\u0435\u043D\u0435\u043D \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u043E\u0431\u044A\u0435\u043A\u0442? ".concat(presentation === presentation1 ? 'ДА (плохо!)' : 'НЕТ (хорошо!)'));
console.log('---\n');
// 2. Добавление слайда
console.log('2. Добавляем новый слайд:');
var newSlide = {
    id: generateId(),
    background: { type: 'solid', color: '#f0f0f0' },
    elements: []
};
var presentation2 = functions.addSlide(presentation1, newSlide);
console.log("\u0411\u044B\u043B\u043E \u0441\u043B\u0430\u0439\u0434\u043E\u0432: ".concat(presentation1.slides.length));
console.log("\u0421\u0442\u0430\u043B\u043E \u0441\u043B\u0430\u0439\u0434\u043E\u0432: ".concat(presentation2.slides.length));
console.log("\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u0441\u043B\u0430\u0439\u0434 ID: ".concat(presentation2.slides[presentation2.slides.length - 1].id));
console.log('---\n');
// 3. Удаление слайда
console.log('3. Удаляем первый слайд:');
var slideIdToDelete = presentation2.slides[0].id;
var presentation3 = functions.deleteSlide(presentation2, slideIdToDelete);
console.log("\u0423\u0434\u0430\u043B\u0438\u043B\u0438 \u0441\u043B\u0430\u0439\u0434 \u0441 ID: ".concat(slideIdToDelete));
console.log("\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C \u0441\u043B\u0430\u0439\u0434\u043E\u0432: ".concat(presentation3.slides.length));
console.log('---\n');
// 4. Перемещение слайда (если есть минимум 2)
if (presentation3.slides.length >= 2) {
    console.log('4. Перемещаем слайды:');
    console.log("\u041F\u0435\u0440\u0435\u0434 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u0435\u043C: [".concat(presentation3.slides.map(function (s) { return s.id; }).join(', '), "]"));
    var presentation4 = functions.moveSlide(presentation3, 0, 1);
    console.log("\u041F\u043E\u0441\u043B\u0435 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u044F: [".concat(presentation4.slides.map(function (s) { return s.id; }).join(', '), "]"));
    console.log('---\n');
    presentation = presentation4;
}
else {
    presentation = presentation3;
    console.log('4. Пропускаем перемещение - недостаточно слайдов\n---\n');
}
// 5. Добавление элемента
console.log('5. Добавляем новый текстовый элемент:');
var newTextElement = {
    id: generateId(),
    type: 'text',
    content: 'Новый текст',
    fontSize: 20,
    fontFamily: 'Verdana',
    color: '#ff0000',
    x: 50,
    y: 50,
    width: 150,
    height: 75
};
var targetSlideId = presentation.slides[0].id;
var presentation5 = functions.addElement(presentation, targetSlideId, newTextElement);
var updatedSlide = presentation5.slides.find(function (s) { return s.id === targetSlideId; });
console.log("\u0414\u043E\u0431\u0430\u0432\u0438\u043B\u0438 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0432 \u0441\u043B\u0430\u0439\u0434: ".concat(targetSlideId));
console.log("\u0422\u0435\u043F\u0435\u0440\u044C \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432 \u0432 \u0441\u043B\u0430\u0439\u0434\u0435: ".concat(updatedSlide === null || updatedSlide === void 0 ? void 0 : updatedSlide.elements.length));
console.log("ID \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D\u043D\u043E\u0433\u043E \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u0430: ".concat(newTextElement.id));
console.log('---\n');
// 6. Удаление элемента
console.log('6. Удаляем первый элемент из первого слайда:');
if (updatedSlide && updatedSlide.elements.length > 0) {
    var elementIdToDelete = updatedSlide.elements[0].id;
    var presentation6 = functions.deleteElement(presentation5, targetSlideId, elementIdToDelete);
    var slideAfterDeletion = presentation6.slides.find(function (s) { return s.id === targetSlideId; });
    console.log("\u0423\u0434\u0430\u043B\u0438\u043B\u0438 \u044D\u043B\u0435\u043C\u0435\u043D\u0442 \u0441 ID: ".concat(elementIdToDelete));
    console.log("\u041E\u0441\u0442\u0430\u043B\u043E\u0441\u044C \u044D\u043B\u0435\u043C\u0435\u043D\u0442\u043E\u0432: ".concat(slideAfterDeletion === null || slideAfterDeletion === void 0 ? void 0 : slideAfterDeletion.elements.length));
    console.log('---\n');
    presentation = presentation6;
}
else {
    presentation = presentation5;
    console.log('Пропускаем удаление - нет элементов\n---\n');
}
// 7. Изменение позиции элемента
console.log('7. Изменяем позицию элемента:');
if (presentation.slides.length > 0 && presentation.slides[0].elements.length > 0) {
    var elementId = presentation.slides[0].elements[0].id;
    console.log("\u042D\u043B\u0435\u043C\u0435\u043D\u0442 \u0434\u043E \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F:", presentation.slides[0].elements[0]);
    var presentation7 = functions.updateElementPosition(presentation, targetSlideId, elementId, 500, 500);
    var updatedElement = presentation7.slides[0].elements[0];
    console.log("\u042D\u043B\u0435\u043C\u0435\u043D\u0442 \u043F\u043E\u0441\u043B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F:", updatedElement);
    console.log("\u041D\u043E\u0432\u0430\u044F \u043F\u043E\u0437\u0438\u0446\u0438\u044F: x=".concat(updatedElement.x, ", y=").concat(updatedElement.y));
    console.log('---\n');
    presentation = presentation7;
}
else {
    console.log('Пропускаем - нет элементов для перемещения\n---\n');
}
// 8. Изменение размера элемента
console.log('8. Изменяем размер элемента:');
if (presentation.slides.length > 0 && presentation.slides[0].elements.length > 0) {
    var elementId = presentation.slides[0].elements[0].id;
    console.log("\u0420\u0430\u0437\u043C\u0435\u0440 \u0434\u043E: ".concat(presentation.slides[0].elements[0].width, "x").concat(presentation.slides[0].elements[0].height));
    var presentation8 = functions.updateElementSize(presentation, targetSlideId, elementId, 600, 400);
    var resizedElement = presentation8.slides[0].elements[0];
    console.log("\u0420\u0430\u0437\u043C\u0435\u0440 \u043F\u043E\u0441\u043B\u0435: ".concat(resizedElement.width, "x").concat(resizedElement.height));
    console.log('---\n');
    presentation = presentation8;
}
else {
    console.log('Пропускаем - нет элементов\n---\n');
}
// 9. Изменение текста
console.log('9. Изменяем содержимое текстового элемента:');
var textElements = presentation.slides.flatMap(function (slide) {
    return slide.elements.filter(function (el) { return el.type === 'text'; });
});
if (textElements.length > 0) {
    var textElementId_1 = textElements[0].id;
    var slideWithText_1 = presentation.slides.find(function (slide) {
        return slide.elements.some(function (el) { return el.id === textElementId_1; });
    });
    console.log("\u0422\u0435\u043A\u0441\u0442 \u0434\u043E: \"".concat(textElements[0].content, "\""));
    var presentation9 = functions.updateTextContent(presentation, slideWithText_1.id, textElementId_1, 'ОБНОВЛЕННЫЙ ТЕКСТ');
    var updatedTextEl = presentation9.slides
        .find(function (s) { return s.id === slideWithText_1.id; })
        .elements.find(function (el) { return el.id === textElementId_1; });
    console.log("\u0422\u0435\u043A\u0441\u0442 \u043F\u043E\u0441\u043B\u0435: \"".concat(updatedTextEl.content, "\""));
    console.log('---\n');
    presentation = presentation9;
}
else {
    console.log('Пропускаем - нет текстовых элементов\n---\n');
}
// 10. Изменение размера текста
console.log('10. Изменяем размер шрифта:');
if (textElements.length > 0) {
    var textElementId_2 = textElements[0].id;
    var slideWithText_2 = presentation.slides.find(function (slide) {
        return slide.elements.some(function (el) { return el.id === textElementId_2; });
    });
    var oldSize = presentation.slides
        .find(function (s) { return s.id === slideWithText_2.id; })
        .elements.find(function (el) { return el.id === textElementId_2; }).fontSize;
    console.log("\u0420\u0430\u0437\u043C\u0435\u0440 \u0448\u0440\u0438\u0444\u0442\u0430 \u0434\u043E: ".concat(oldSize));
    var presentation10 = functions.updateTextFontSize(presentation, slideWithText_2.id, textElementId_2, 32);
    var updatedTextEl = presentation10.slides
        .find(function (s) { return s.id === slideWithText_2.id; })
        .elements.find(function (el) { return el.id === textElementId_2; });
    console.log("\u0420\u0430\u0437\u043C\u0435\u0440 \u0448\u0440\u0438\u0444\u0442\u0430 \u043F\u043E\u0441\u043B\u0435: ".concat(updatedTextEl.fontSize));
    console.log('---\n');
    presentation = presentation10;
}
else {
    console.log('Пропускаем - нет текстовых элементов\n---\n');
}
// 11. Изменение шрифта
console.log('11. Изменяем семейство шрифтов:');
if (textElements.length > 0) {
    var textElementId_3 = textElements[0].id;
    var slideWithText_3 = presentation.slides.find(function (slide) {
        return slide.elements.some(function (el) { return el.id === textElementId_3; });
    });
    var oldFont = presentation.slides
        .find(function (s) { return s.id === slideWithText_3.id; })
        .elements.find(function (el) { return el.id === textElementId_3; }).fontFamily;
    console.log("\u0428\u0440\u0438\u0444\u0442 \u0434\u043E: ".concat(oldFont));
    var presentation11 = functions.updateTextFontFamily(presentation, slideWithText_3.id, textElementId_3, 'Times New Roman');
    var updatedTextEl = presentation11.slides
        .find(function (s) { return s.id === slideWithText_3.id; })
        .elements.find(function (el) { return el.id === textElementId_3; });
    console.log("\u0428\u0440\u0438\u0444\u0442 \u043F\u043E\u0441\u043B\u0435: ".concat(updatedTextEl.fontFamily));
    console.log('---\n');
    presentation = presentation11;
}
else {
    console.log('Пропускаем - нет текстовых элементов\n---\n');
}
// 12. Изменение фона слайда
console.log('12. Изменяем фон первого слайда:');
var firstSlide = presentation.slides[0];
console.log("\u0424\u043E\u043D \u0434\u043E: ".concat(JSON.stringify(firstSlide.background)));
var presentation12 = functions.updateSlideBackground(presentation, firstSlide.id, { type: 'solid', color: '#0000ff' });
var updatedSlideBg = presentation12.slides.find(function (s) { return s.id === firstSlide.id; });
console.log("\u0424\u043E\u043D \u043F\u043E\u0441\u043B\u0435: ".concat(JSON.stringify(updatedSlideBg.background)));
console.log('---\n');
// Финальная проверка
console.log('=== ФИНАЛЬНАЯ ПРОВЕРКА ===\n');
console.log('Исходная презентация НЕ ИЗМЕНИЛАСЬ:');
var originalIds = [slide1.id, slide2.id];
console.log("\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0435 ID \u0441\u043B\u0430\u0439\u0434\u043E\u0432: ".concat(originalIds.join(', ')));
console.log("\u0422\u0435\u043A\u0443\u0449\u0438\u0435 ID \u0441\u043B\u0430\u0439\u0434\u043E\u0432: ".concat(presentation12.slides.map(function (s) { return s.id; }).join(', ')));
console.log('\n=== ВСЕ ФУНКЦИИ ПРОТЕСТИРОВАНЫ ===');
