// test-runner.ts
import { 
    Presentation, 
    Slide, 
    TextElement, 
    ImageElement, 
    Background, 
    Id 
} from './types';
import * as functions from './functions';

// Генератор ID
const generateId = (): Id => `id-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Создаем тестовые данные
console.log('=== СОЗДАЕМ ТЕСТОВЫЕ ДАННЫЕ ===\n');

const textElement: TextElement = {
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

const imageElement: ImageElement = {
    id: generateId(),
    type: 'image',
    src: 'image.jpg',
    x: 300,
    y: 200,
    width: 400,
    height: 300
};

const slide1: Slide = {
    id: generateId(),
    background: { type: 'solid', color: '#ffffff' },
    elements: [textElement]
};

const slide2: Slide = {
    id: generateId(),
    background: { type: 'image', src: 'bg.jpg' },
    elements: [imageElement]
};

let presentation: Presentation = {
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
const presentation1 = functions.changePresentationTitle(presentation, 'Новое название');
console.log(`Старое название: "${presentation.title}"`);
console.log(`Новое название: "${presentation1.title}"`);
console.log(`Изменен исходный объект? ${presentation === presentation1 ? 'ДА (плохо!)' : 'НЕТ (хорошо!)'}`);
console.log('---\n');

// 2. Добавление слайда
console.log('2. Добавляем новый слайд:');
const newSlide: Slide = {
    id: generateId(),
    background: { type: 'solid', color: '#f0f0f0' },
    elements: []
};
const presentation2 = functions.addSlide(presentation1, newSlide);
console.log(`Было слайдов: ${presentation1.slides.length}`);
console.log(`Стало слайдов: ${presentation2.slides.length}`);
console.log(`Последний слайд ID: ${presentation2.slides[presentation2.slides.length - 1].id}`);
console.log('---\n');

// 3. Удаление слайда
console.log('3. Удаляем первый слайд:');
const slideIdToDelete = presentation2.slides[0].id;
const presentation3 = functions.deleteSlide(presentation2, slideIdToDelete);
console.log(`Удалили слайд с ID: ${slideIdToDelete}`);
console.log(`Осталось слайдов: ${presentation3.slides.length}`);
console.log('---\n');

// 4. Перемещение слайда (если есть минимум 2)
if (presentation3.slides.length >= 2) {
    console.log('4. Перемещаем слайды:');
    console.log(`Перед перемещением: [${presentation3.slides.map(s => s.id).join(', ')}]`);
    const presentation4 = functions.moveSlide(presentation3, 0, 1);
    console.log(`После перемещения: [${presentation4.slides.map(s => s.id).join(', ')}]`);
    console.log('---\n');
    presentation = presentation4;
} else {
    presentation = presentation3;
    console.log('4. Пропускаем перемещение - недостаточно слайдов\n---\n');
}

// 5. Добавление элемента
console.log('5. Добавляем новый текстовый элемент:');
const newTextElement: TextElement = {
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

const targetSlideId = presentation.slides[0].id;
const presentation5 = functions.addElement(presentation, targetSlideId, newTextElement);
const updatedSlide = presentation5.slides.find(s => s.id === targetSlideId);
console.log(`Добавили элемент в слайд: ${targetSlideId}`);
console.log(`Теперь элементов в слайде: ${updatedSlide?.elements.length}`);
console.log(`ID добавленного элемента: ${newTextElement.id}`);
console.log('---\n');

// 6. Удаление элемента
console.log('6. Удаляем первый элемент из первого слайда:');
if (updatedSlide && updatedSlide.elements.length > 0) {
    const elementIdToDelete = updatedSlide.elements[0].id;
    const presentation6 = functions.deleteElement(presentation5, targetSlideId, elementIdToDelete);
    const slideAfterDeletion = presentation6.slides.find(s => s.id === targetSlideId);
    console.log(`Удалили элемент с ID: ${elementIdToDelete}`);
    console.log(`Осталось элементов: ${slideAfterDeletion?.elements.length}`);
    console.log('---\n');
    presentation = presentation6;
} else {
    presentation = presentation5;
    console.log('Пропускаем удаление - нет элементов\n---\n');
}

// 7. Изменение позиции элемента
console.log('7. Изменяем позицию элемента:');
if (presentation.slides.length > 0 && presentation.slides[0].elements.length > 0) {
    const elementId = presentation.slides[0].elements[0].id;
    console.log(`Элемент до изменения:`, presentation.slides[0].elements[0]);
    
    const presentation7 = functions.updateElementPosition(
        presentation, 
        targetSlideId, 
        elementId, 
        500, 
        500
    );
    
    const updatedElement = presentation7.slides[0].elements[0];
    console.log(`Элемент после изменения:`, updatedElement);
    console.log(`Новая позиция: x=${updatedElement.x}, y=${updatedElement.y}`);
    console.log('---\n');
    presentation = presentation7;
} else {
    console.log('Пропускаем - нет элементов для перемещения\n---\n');
}

// 8. Изменение размера элемента
console.log('8. Изменяем размер элемента:');
if (presentation.slides.length > 0 && presentation.slides[0].elements.length > 0) {
    const elementId = presentation.slides[0].elements[0].id;
    console.log(`Размер до: ${presentation.slides[0].elements[0].width}x${presentation.slides[0].elements[0].height}`);
    
    const presentation8 = functions.updateElementSize(
        presentation,
        targetSlideId,
        elementId,
        600,
        400
    );
    
    const resizedElement = presentation8.slides[0].elements[0];
    console.log(`Размер после: ${resizedElement.width}x${resizedElement.height}`);
    console.log('---\n');
    presentation = presentation8;
} else {
    console.log('Пропускаем - нет элементов\n---\n');
}

// 9. Изменение текста
console.log('9. Изменяем содержимое текстового элемента:');
const textElements = presentation.slides.flatMap(slide => 
    slide.elements.filter(el => el.type === 'text')
);

if (textElements.length > 0) {
    const textElementId = textElements[0].id;
    const slideWithText = presentation.slides.find(slide => 
        slide.elements.some(el => el.id === textElementId)
    )!;
    
    console.log(`Текст до: "${(textElements[0] as TextElement).content}"`);
    
    const presentation9 = functions.updateTextContent(
        presentation,
        slideWithText.id,
        textElementId,
        'ОБНОВЛЕННЫЙ ТЕКСТ'
    );
    
    const updatedTextEl = presentation9.slides
        .find(s => s.id === slideWithText.id)!
        .elements.find(el => el.id === textElementId) as TextElement;
    
    console.log(`Текст после: "${updatedTextEl.content}"`);
    console.log('---\n');
    presentation = presentation9;
} else {
    console.log('Пропускаем - нет текстовых элементов\n---\n');
}

// 10. Изменение размера текста
console.log('10. Изменяем размер шрифта:');
if (textElements.length > 0) {
    const textElementId = textElements[0].id;
    const slideWithText = presentation.slides.find(slide => 
        slide.elements.some(el => el.id === textElementId)
    )!;
    
    const oldSize = (presentation.slides
        .find(s => s.id === slideWithText.id)!
        .elements.find(el => el.id === textElementId) as TextElement).fontSize;
    
    console.log(`Размер шрифта до: ${oldSize}`);
    
    const presentation10 = functions.updateTextFontSize(
        presentation,
        slideWithText.id,
        textElementId,
        32
    );
    
    const updatedTextEl = presentation10.slides
        .find(s => s.id === slideWithText.id)!
        .elements.find(el => el.id === textElementId) as TextElement;
    
    console.log(`Размер шрифта после: ${updatedTextEl.fontSize}`);
    console.log('---\n');
    presentation = presentation10;
} else {
    console.log('Пропускаем - нет текстовых элементов\n---\n');
}

// 11. Изменение шрифта
console.log('11. Изменяем семейство шрифтов:');
if (textElements.length > 0) {
    const textElementId = textElements[0].id;
    const slideWithText = presentation.slides.find(slide => 
        slide.elements.some(el => el.id === textElementId)
    )!;
    
    const oldFont = (presentation.slides
        .find(s => s.id === slideWithText.id)!
        .elements.find(el => el.id === textElementId) as TextElement).fontFamily;
    
    console.log(`Шрифт до: ${oldFont}`);
    
    const presentation11 = functions.updateTextFontFamily(
        presentation,
        slideWithText.id,
        textElementId,
        'Times New Roman'
    );
    
    const updatedTextEl = presentation11.slides
        .find(s => s.id === slideWithText.id)!
        .elements.find(el => el.id === textElementId) as TextElement;
    
    console.log(`Шрифт после: ${updatedTextEl.fontFamily}`);
    console.log('---\n');
    presentation = presentation11;
} else {
    console.log('Пропускаем - нет текстовых элементов\n---\n');
}

// 12. Изменение фона слайда
console.log('12. Изменяем фон первого слайда:');
const firstSlide = presentation.slides[0];
console.log(`Фон до: ${JSON.stringify(firstSlide.background)}`);

const presentation12 = functions.updateSlideBackground(
    presentation,
    firstSlide.id,
    { type: 'solid', color: '#0000ff' }
);

const updatedSlideBg = presentation12.slides.find(s => s.id === firstSlide.id)!;
console.log(`Фон после: ${JSON.stringify(updatedSlideBg.background)}`);
console.log('---\n');

// Финальная проверка
console.log('=== ФИНАЛЬНАЯ ПРОВЕРКА ===\n');
console.log('Исходная презентация НЕ ИЗМЕНИЛАСЬ:');
const originalIds = [slide1.id, slide2.id];
console.log(`Исходные ID слайдов: ${originalIds.join(', ')}`);
console.log(`Текущие ID слайдов: ${presentation12.slides.map(s => s.id).join(', ')}`);

console.log('\n=== ВСЕ ФУНКЦИИ ПРОТЕСТИРОВАНЫ ===');