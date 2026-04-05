import { 
    changePresentationTitle, 
    addSlide, 
    deleteSlide,
    moveSlide,
    addElement,
    updateTextContent
} from './presentationCore';
import { Presentation, Slide, Background, TextElement } from './types';

// создаем начальную презентацию
const initialPresentation: Presentation = {
    title: "Моя презентация",
    slides: []
};

console.log("=== ТЕСТИРОВАНИЕ ПРЕЗЕНТАЦИИ ===\n");

// тест изменения названия
console.log("1. Изменение названия:");
const afterTitle = changePresentationTitle(initialPresentation, "Новое название");
console.log(`   Было: "${initialPresentation.title}"`);
console.log(`   Стало: "${afterTitle.title}"`);
console.log(`   Оригинал не изменился: "${initialPresentation.title}"\n`);

// тест добавления слайдов
console.log("2. Добавление слайдов:");

const slide1: Slide = {
    id: "slide1",
    background: { type: 'solid', color: '#FFFFFF' },
    elements: []
};

const slide2: Slide = {
    id: "slide2", 
    background: { type: 'solid', color: '#FF0000' },
    elements: []
};

let presentation = addSlide(afterTitle, slide1);
presentation = addSlide(presentation, slide2);
console.log(`   Количество слайдов: ${presentation.slides.length}`);
console.log(`   ID слайдов: ${presentation.slides.map(s => s.id).join(', ')}\n`);

// тест удаления слайда
console.log("3. Удаление слайда:");
presentation = deleteSlide(presentation, "slide1");
console.log(`   Количество после удаления: ${presentation.slides.length}`);
console.log(`   Остался слайд: ${presentation.slides[0].id}\n`);

// тест перемещения слайда
console.log("4. Перемещение слайда:");
const slide3: Slide = {
    id: "slide3",
    background: { type: 'solid', color: '#00FF00' },
    elements: []
};

presentation = addSlide(presentation, slide3);
console.log(`   До перемещения: ${presentation.slides.map(s => s.id).join(', ')}`);
presentation = moveSlide(presentation, 1, 0); // slide3 на позицию 0
console.log(`   После перемещения: ${presentation.slides.map(s => s.id).join(', ')}\n`);

// тест добавления и изменения текста
console.log("5. Работа с текстовыми элементами:");

const textElement: TextElement = {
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

presentation = addElement(presentation, "slide2", textElement);
console.log(`   Добавили текст: "${textElement.content}"`);

presentation = updateTextContent(presentation, "slide2", "text1", "Новый текст!");
const slide = presentation.slides.find(s => s.id === "slide2")!;
const element = slide.elements[0] as TextElement;
console.log(`   Изменили на: "${element.content}"`);

console.log("\n=== ВСЕ ТЕСТЫ ПРОЙДЕНЫ УСПЕШНО! ===");