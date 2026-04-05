"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.changePresentationTitle = changePresentationTitle;
exports.addSlide = addSlide;
exports.deleteSlide = deleteSlide;
exports.moveSlide = moveSlide;
exports.addElement = addElement;
exports.deleteElement = deleteElement;
exports.updateElementPosition = updateElementPosition;
exports.updateElementSize = updateElementSize;
exports.updateTextContent = updateTextContent;
exports.updateTextFontSize = updateTextFontSize;
exports.updateTextFontFamily = updateTextFontFamily;
exports.updateSlideBackground = updateSlideBackground;
// изменение названия презентации
function changePresentationTitle(p, newTitle) {
    return __assign(__assign({}, p), { title: newTitle });
}
// добавление слайда
function addSlide(p, newSlide) {
    return __assign(__assign({}, p), { slides: __spreadArray(__spreadArray([], p.slides, true), [newSlide], false) });
}
// удаление слайда
function deleteSlide(p, slideId) {
    return __assign(__assign({}, p), { slides: p.slides.filter(function (slide) { return slide.id !== slideId; }) });
}
// изменение позиции слайда
function moveSlide(p, fromIndex, toIndex) {
    if (fromIndex < 0 || fromIndex >= p.slides.length || toIndex < 0 || toIndex >= p.slides.length) {
        return p;
    }
    var newSlides = __spreadArray([], p.slides, true);
    var moved = newSlides.splice(fromIndex, 1)[0];
    newSlides.splice(toIndex, 0, moved);
    return __assign(__assign({}, p), { slides: newSlides });
}
// добавление текста и картинки
function addElement(p, slideId, element) {
    var slideIndex = p.slides.findIndex(function (s) { return s.id === slideId; });
    if (slideIndex === -1)
        return p;
    var newSlides = __spreadArray([], p.slides, true);
    newSlides[slideIndex] = __assign({}, newSlides[slideIndex]);
    newSlides[slideIndex].elements = __spreadArray(__spreadArray([], newSlides[slideIndex].elements, true), [element], false);
    return __assign(__assign({}, p), { slides: newSlides });
}
// удаление текста и картинки  
function deleteElement(p, slideId, elementId) {
    var slideIndex = p.slides.findIndex(function (s) { return s.id === slideId; });
    if (slideIndex === -1)
        return p;
    var newSlides = __spreadArray([], p.slides, true);
    newSlides[slideIndex] = __assign({}, newSlides[slideIndex]);
    newSlides[slideIndex].elements = newSlides[slideIndex].elements.filter(function (el) { return el.id !== elementId; });
    return __assign(__assign({}, p), { slides: newSlides });
}
// изменение позиции текста/картинки
function updateElementPosition(p, slideId, elementId, x, y) {
    var slideIndex = p.slides.findIndex(function (s) { return s.id === slideId; });
    if (slideIndex === -1)
        return p;
    var elementIndex = p.slides[slideIndex].elements.findIndex(function (el) { return el.id === elementId; });
    if (elementIndex === -1)
        return p;
    var newSlides = __spreadArray([], p.slides, true);
    newSlides[slideIndex] = __assign({}, newSlides[slideIndex]);
    newSlides[slideIndex].elements = __spreadArray([], newSlides[slideIndex].elements, true);
    newSlides[slideIndex].elements[elementIndex] = __assign(__assign({}, newSlides[slideIndex].elements[elementIndex]), { x: x, y: y });
    return __assign(__assign({}, p), { slides: newSlides });
}
// изменение размера текста/картинки
function updateElementSize(p, slideId, elementId, width, height) {
    var slideIndex = p.slides.findIndex(function (s) { return s.id === slideId; });
    if (slideIndex === -1)
        return p;
    var elementIndex = p.slides[slideIndex].elements.findIndex(function (el) { return el.id === elementId; });
    if (elementIndex === -1)
        return p;
    var newSlides = __spreadArray([], p.slides, true);
    newSlides[slideIndex] = __assign({}, newSlides[slideIndex]);
    newSlides[slideIndex].elements = __spreadArray([], newSlides[slideIndex].elements, true);
    newSlides[slideIndex].elements[elementIndex] = __assign(__assign({}, newSlides[slideIndex].elements[elementIndex]), { width: width, height: height });
    return __assign(__assign({}, p), { slides: newSlides });
}
// изменение текста
function updateTextContent(p, slideId, elementId, content) {
    var slideIndex = p.slides.findIndex(function (s) { return s.id === slideId; });
    if (slideIndex === -1)
        return p;
    var elementIndex = p.slides[slideIndex].elements.findIndex(function (el) { return el.id === elementId; });
    if (elementIndex === -1)
        return p;
    var element = p.slides[slideIndex].elements[elementIndex];
    if (element.type !== 'text')
        return p;
    var newSlides = __spreadArray([], p.slides, true);
    newSlides[slideIndex] = __assign({}, newSlides[slideIndex]);
    newSlides[slideIndex].elements = __spreadArray([], newSlides[slideIndex].elements, true);
    newSlides[slideIndex].elements[elementIndex] = __assign(__assign({}, element), { content: content });
    return __assign(__assign({}, p), { slides: newSlides });
}
// изменение размера текста
function updateTextFontSize(p, slideId, elementId, fontSize) {
    var slideIndex = p.slides.findIndex(function (s) { return s.id === slideId; });
    if (slideIndex === -1)
        return p;
    var elementIndex = p.slides[slideIndex].elements.findIndex(function (el) { return el.id === elementId; });
    if (elementIndex === -1)
        return p;
    var element = p.slides[slideIndex].elements[elementIndex];
    if (element.type !== 'text')
        return p;
    var newSlides = __spreadArray([], p.slides, true);
    newSlides[slideIndex] = __assign({}, newSlides[slideIndex]);
    newSlides[slideIndex].elements = __spreadArray([], newSlides[slideIndex].elements, true);
    newSlides[slideIndex].elements[elementIndex] = __assign(__assign({}, element), { fontSize: fontSize });
    return __assign(__assign({}, p), { slides: newSlides });
}
// изменение семейства шрифтов у текста
function updateTextFontFamily(p, slideId, elementId, fontFamily) {
    var slideIndex = p.slides.findIndex(function (s) { return s.id === slideId; });
    if (slideIndex === -1)
        return p;
    var elementIndex = p.slides[slideIndex].elements.findIndex(function (el) { return el.id === elementId; });
    if (elementIndex === -1)
        return p;
    var element = p.slides[slideIndex].elements[elementIndex];
    if (element.type !== 'text')
        return p;
    var newSlides = __spreadArray([], p.slides, true);
    newSlides[slideIndex] = __assign({}, newSlides[slideIndex]);
    newSlides[slideIndex].elements = __spreadArray([], newSlides[slideIndex].elements, true);
    newSlides[slideIndex].elements[elementIndex] = __assign(__assign({}, element), { fontFamily: fontFamily });
    return __assign(__assign({}, p), { slides: newSlides });
}
// изменение фона слайда
function updateSlideBackground(p, slideId, background) {
    var slideIndex = p.slides.findIndex(function (s) { return s.id === slideId; });
    if (slideIndex === -1)
        return p;
    var newSlides = __spreadArray([], p.slides, true);
    newSlides[slideIndex] = __assign(__assign({}, newSlides[slideIndex]), { background: background });
    return __assign(__assign({}, p), { slides: newSlides });
}
