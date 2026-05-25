const form = document.getElementById('resumeForm');
const resultDiv = document.getElementById('result');
const loading = document.getElementById('loading');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fileInput = document.getElementById('resume');

    const formData = new FormData();
    formData.append('resume', fileInput.files[0]);

    loading.classList.remove('hidden');
    resultDiv.innerHTML = '';

    try {
        const response = await fetch('/analyze', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        loading.classList.add('hidden');

        resultDiv.innerHTML = `
            <h2>Analysis Result</h2>
            <p>${data.analysis.replace(/\n/g, '<br>')}</p>
        `;

    } catch (error) {
        loading.classList.add('hidden');
        resultDiv.innerHTML = 'Error analyzing resume';
    }
});