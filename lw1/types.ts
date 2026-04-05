    export type Id = string;                 //идентификатор
    export type Color = string;              //цвет 

    export type Background = // тип фона слайда
        | { type: 'solid', color: Color }    // цвет
        | { type: 'image', src: string };    // картинка

    export type BaseElement = { //тип для всех элементов на слайде
        id: Id;          // ID элемента
        x: number;       
        y: number;       
        width: number;   
        height: number;  
    };

    export type TextElement = BaseElement & { //текстовый элемент
        type: 'text';        // тип элемента
        content: string;     // содержимое текста
        fontSize: number;    //размер шрифта
        fontFamily: string;  // шрифт 
        color: Color;        //цвет текста
    };

    export type ImageElement = BaseElement & { //картинка
        type: 'image';      
        src: string;        // путь к изображению
    };

    export type Element = TextElement | ImageElement; // объединенный тип элемента

    export type Slide = { // тип слайда
        id: Id;                // ID слайда
        background: Background; // фон слайда
        elements: Element[];    // массив элементов на слайде
    };

    export type SlideCollection = Slide[]; // колекция слайдов

    export type Selection =  // тип выделения (что выбрано)
        | { type: 'presentation' }                      // выбрана вся презентация
        | { type: 'slide', slideId: Id }                // выбран определеный слайд
        | { type: 'element', slideId: Id, elementId: Id }; // выбран элемент

    export type Presentation = { // тип презентации
        title: string;           // название презентации
        slides: SlideCollection; // колекция слайдов
    };