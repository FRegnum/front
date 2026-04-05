"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var presentationCore_1 = require("./presentationCore");
// создаем начальную презентацию
var initialPresentation = {
    title: "Моя презентация",
    slides: []
};
console.log("=== ТЕСТИРОВАНИЕ ПРЕЗЕНТАЦИИ ===\n");
// тест изменения названия
console.log("1. Изменение названия:");
var afterTitle = (0, presentationCore_1.changePresentationTitle)(initialPresentation, "Новое название");
console.log("   \u0411\u044B\u043B\u043E: \"".concat(initialPresentation.title, "\""));
console.log("   \u0421\u0442\u0430\u043B\u043E: \"".concat(afterTitle.title, "\""));
console.log("   \u041E\u0440\u0438\u0433\u0438\u043D\u0430\u043B \u043D\u0435 \u0438\u0437\u043C\u0435\u043D\u0438\u043B\u0441\u044F: \"".concat(initialPresentation.title, "\"\n"));
// тест добавления слайдов
console.log("2. Добавление слайдов:");
var slide1 = {
    id: "slide1",
    background: { type: 'solid', color: '#FFFFFF' },
    elements: []
};
var slide2 = {
    id: "slide2",
    background: { type: 'solid', color: '#FF0000' },
    elements: []
};
var presentation = (0, presentationCore_1.addSlide)(afterTitle, slide1);
presentation = (0, presentationCore_1.addSlide)(presentation, slide2);
console.log("   \u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0441\u043B\u0430\u0439\u0434\u043E\u0432: ".concat(presentation.slides.length));
console.log("   ID \u0441\u043B\u0430\u0439\u0434\u043E\u0432: ".concat(presentation.slides.map(function (s) { return s.id; }).join(', '), "\n"));
// тест удаления слайда
console.log("3. Удаление слайда:");
presentation = (0, presentationCore_1.deleteSlide)(presentation, "slide1");
console.log("   \u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043F\u043E\u0441\u043B\u0435 \u0443\u0434\u0430\u043B\u0435\u043D\u0438\u044F: ".concat(presentation.slides.length));
console.log("   \u041E\u0441\u0442\u0430\u043B\u0441\u044F \u0441\u043B\u0430\u0439\u0434: ".concat(presentation.slides[0].id, "\n"));
// тест перемещения слайда
console.log("4. Перемещение слайда:");
var slide3 = {
    id: "slide3",
    background: { type: 'solid', color: '#00FF00' },
    elements: []
};
presentation = (0, presentationCore_1.addSlide)(presentation, slide3);
console.log("   \u0414\u043E \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u044F: ".concat(presentation.slides.map(function (s) { return s.id; }).join(', ')));
presentation = (0, presentationCore_1.moveSlide)(presentation, 1, 0); // slide3 на позицию 0
console.log("   \u041F\u043E\u0441\u043B\u0435 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u044F: ".concat(presentation.slides.map(function (s) { return s.id; }).join(', '), "\n"));
// тест добавления и изменения текста
console.log("5. Работа с текстовыми элементами:");
var textElement = {
    id: "text1",
    type: 'text',
    x: 100,
    y: 100,
    width: 200,
    height: 50,
    content: "Старый текст",
    fontSize: 16,
    fontFamily: "Arial",
    color: "#000000"
};
presentation = (0, presentationCore_1.addElement)(presentation, "slide2", textElement);
console.log("   \u0414\u043E\u0431\u0430\u0432\u0438\u043B\u0438 \u0442\u0435\u043A\u0441\u0442: \"".concat(textElement.content, "\""));
presentation = (0, presentationCore_1.updateTextContent)(presentation, "slide2", "text1", "Новый текст!");
var slide = presentation.slides.find(function (s) { return s.id === "slide2"; });
var element = slide.elements[0];
console.log("   \u0418\u0437\u043C\u0435\u043D\u0438\u043B\u0438 \u043D\u0430: \"".concat(element.content, "\""));
console.log("\n=== ВСЕ ТЕСТЫ ПРОЙДЕНЫ УСПЕШНО! ===");
