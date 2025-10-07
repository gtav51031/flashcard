document.addEventListener('DOMContentLoaded', () => {
    const flashcard = document.querySelector('.flashcard');
    const wordEl = document.getElementById('word');
    const translationEl = document.getElementById('translation');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const newWordInput = document.getElementById('newWord');
    const newTranslationInput = document.getElementById('newTranslation');
    const addBtn = document.getElementById('addBtn');

    let cards = [
        { word: 'Hello', translation: 'مرحباً' },
        { word: 'World', translation: 'عالم' },
        { word: 'Computer', translation: 'حاسوب' },
        { word: 'Code', translation: 'كود' }
    ];

    let currentCardIndex = 0;

    function updateCard() {
        if (cards.length > 0) {
            const currentCard = cards[currentCardIndex];
            wordEl.textContent = currentCard.word;
            translationEl.textContent = currentCard.translation;
            flashcard.classList.remove('flipped');
        } else {
            wordEl.textContent = 'لا توجد بطاقات';
            translationEl.textContent = 'أضف بطاقة جديدة';
        }
    }

    function flipCard() {
        flashcard.classList.toggle('flipped');
    }

    function showNextCard() {
        currentCardIndex = (currentCardIndex + 1) % cards.length;
        updateCard();
    }

    function showPrevCard() {
        currentCardIndex = (currentCardIndex - 1 + cards.length) % cards.length;
        updateCard();
    }

    function addCard() {
        const newWord = newWordInput.value.trim();
        const newTranslation = newTranslationInput.value.trim();

        if (newWord && newTranslation) {
            cards.push({ word: newWord, translation: newTranslation });
            newWordInput.value = '';
            newTranslationInput.value = '';
            currentCardIndex = cards.length - 1;
            updateCard();
            alert('تمت إضافة البطاقة بنجاح!');
        } else {
            alert('يرجى إدخال الكلمة وترجمتها.');
        }
    }

    flashcard.addEventListener('click', flipCard);
    nextBtn.addEventListener('click', showNextCard);
    prevBtn.addEventListener('click', showPrevCard);
    addBtn.addEventListener('click', addCard);

    updateCard();
});
