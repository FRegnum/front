import { Presentation, Slide, Element, Background, TextElement, Id } from './types';

// изменение названия презентации
export function changePresentationTitle(p: Presentation, newTitle: string): Presentation {
    return { ...p, title: newTitle };
}

// добавление слайда
export function addSlide(p: Presentation, newSlide: Slide): Presentation {
    return { ...p, slides: [...p.slides, newSlide] };
}

// удаление слайда
export function deleteSlide(p: Presentation, slideId: Id): Presentation {
    return { ...p, slides: p.slides.filter(slide => slide.id !== slideId) };
}

// изменение позиции слайда
export function moveSlide(p: Presentation, fromIndex: number, toIndex: number): Presentation {
    if (fromIndex < 0 || fromIndex >= p.slides.length || toIndex < 0 || toIndex >= p.slides.length) {
        return p;
    }
    
    const newSlides = [...p.slides];
    const [moved] = newSlides.splice(fromIndex, 1);
    newSlides.splice(toIndex, 0, moved);
    
    return { ...p, slides: newSlides };
}

// добавление текста и картинки
export function addElement(p: Presentation, slideId: Id, element: Element): Presentation {
    const slideIndex = p.slides.findIndex(s => s.id === slideId);
    if (slideIndex === -1) return p;
    
    const newSlides = [...p.slides];
    newSlides[slideIndex] = { ...newSlides[slideIndex] };
    newSlides[slideIndex].elements = [...newSlides[slideIndex].elements, element];
    
    return { ...p, slides: newSlides };
}

// удаление текста и картинки  
export function deleteElement(p: Presentation, slideId: Id, elementId: Id): Presentation {
    const slideIndex = p.slides.findIndex(s => s.id === slideId);
    if (slideIndex === -1) return p;
    
    const newSlides = [...p.slides];
    newSlides[slideIndex] = { ...newSlides[slideIndex] };
    newSlides[slideIndex].elements = newSlides[slideIndex].elements.filter(el => el.id !== elementId);
    
    return { ...p, slides: newSlides };
}

// изменение позиции текста/картинки
export function updateElementPosition(p: Presentation, slideId: Id, elementId: Id, x: number, y: number): Presentation {
    const slideIndex = p.slides.findIndex(s => s.id === slideId);
    if (slideIndex === -1) return p;
    
    const elementIndex = p.slides[slideIndex].elements.findIndex(el => el.id === elementId);
    if (elementIndex === -1) return p;
    
    const newSlides = [...p.slides];
    newSlides[slideIndex] = { ...newSlides[slideIndex] };
    newSlides[slideIndex].elements = [...newSlides[slideIndex].elements];
    newSlides[slideIndex].elements[elementIndex] = {
        ...newSlides[slideIndex].elements[elementIndex],
        x, y
    };
    
    return { ...p, slides: newSlides };
}

// изменение размера текста/картинки
export function updateElementSize(p: Presentation, slideId: Id, elementId: Id, width: number, height: number): Presentation {
    const slideIndex = p.slides.findIndex(s => s.id === slideId);
    if (slideIndex === -1) return p;
    
    const elementIndex = p.slides[slideIndex].elements.findIndex(el => el.id === elementId);
    if (elementIndex === -1) return p;
    
    const newSlides = [...p.slides];
    newSlides[slideIndex] = { ...newSlides[slideIndex] };
    newSlides[slideIndex].elements = [...newSlides[slideIndex].elements];
    newSlides[slideIndex].elements[elementIndex] = {
        ...newSlides[slideIndex].elements[elementIndex],
        width, height
    };
    
    return { ...p, slides: newSlides };
}

// изменение текста
export function updateTextContent(p: Presentation, slideId: Id, elementId: Id, content: string): Presentation {
    const slideIndex = p.slides.findIndex(s => s.id === slideId);
    if (slideIndex === -1) return p;
    
    const elementIndex = p.slides[slideIndex].elements.findIndex(el => el.id === elementId);
    if (elementIndex === -1) return p;
    
    const element = p.slides[slideIndex].elements[elementIndex];
    if (element.type !== 'text') return p;
    
    const newSlides = [...p.slides];
    newSlides[slideIndex] = { ...newSlides[slideIndex] };
    newSlides[slideIndex].elements = [...newSlides[slideIndex].elements];
    newSlides[slideIndex].elements[elementIndex] = {
        ...element,
        content
    };
    
    return { ...p, slides: newSlides };
}

// изменение размера текста
export function updateTextFontSize(p: Presentation, slideId: Id, elementId: Id, fontSize: number): Presentation {
    const slideIndex = p.slides.findIndex(s => s.id === slideId);
    if (slideIndex === -1) return p;
    
    const elementIndex = p.slides[slideIndex].elements.findIndex(el => el.id === elementId);
    if (elementIndex === -1) return p;
    
    const element = p.slides[slideIndex].elements[elementIndex];
    if (element.type !== 'text') return p;
    
    const newSlides = [...p.slides];
    newSlides[slideIndex] = { ...newSlides[slideIndex] };
    newSlides[slideIndex].elements = [...newSlides[slideIndex].elements];
    newSlides[slideIndex].elements[elementIndex] = {
        ...element,
        fontSize
    };
    
    return { ...p, slides: newSlides };
}

// изменение семейства шрифтов у текста
export function updateTextFontFamily(p: Presentation, slideId: Id, elementId: Id, fontFamily: string): Presentation {
    const slideIndex = p.slides.findIndex(s => s.id === slideId);
    if (slideIndex === -1) return p;
    
    const elementIndex = p.slides[slideIndex].elements.findIndex(el => el.id === elementId);
    if (elementIndex === -1) return p;
    
    const element = p.slides[slideIndex].elements[elementIndex];
    if (element.type !== 'text') return p;
    
    const newSlides = [...p.slides];
    newSlides[slideIndex] = { ...newSlides[slideIndex] };
    newSlides[slideIndex].elements = [...newSlides[slideIndex].elements];
    newSlides[slideIndex].elements[elementIndex] = {
        ...element,
        fontFamily
    };
    
    return { ...p, slides: newSlides };
}

// изменение фона слайда
export function updateSlideBackground(p: Presentation, slideId: Id, background: Background): Presentation {
    const slideIndex = p.slides.findIndex(s => s.id === slideId);
    if (slideIndex === -1) return p;
    
    const newSlides = [...p.slides];
    newSlides[slideIndex] = {
        ...newSlides[slideIndex],
        background
    };
    
    return { ...p, slides: newSlides };
}