document.querySelector('#form-text-editor').addEventListener('submit', e => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const spanInputValue = document.getElementById('input-value');
    spanInputValue.innerText = `Input : ${formData.get('input')}`;
    spanInputValue.style.display = 'inline-block';

    const spanTextareaValue = document.getElementById('textarea-value');
    spanTextareaValue.innerText = `Textarea : ${formData.get('textarea')}`;
    spanTextareaValue.style.display = 'inline-block';
});