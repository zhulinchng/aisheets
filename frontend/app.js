document.addEventListener('DOMContentLoaded', () => {
    loadConfig();
});

document.getElementById('upload-form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const fileInput = document.getElementById('file-input');
    const file = fileInput.files[0];
    const uploadMessage = document.getElementById('upload-message');

    if (!file) {
        uploadMessage.textContent = 'Please select a file.';
        return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await fetch('/api/upload-file', {
            method: 'POST',
            body: formData
        });

        const result = await response.json();
        uploadMessage.textContent = result.message || result.error;
    } catch (error) {
        uploadMessage.textContent = 'An error occurred while uploading the file.';
    }
});

document.getElementById('openai-form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const modelEndpointUrl = document.getElementById('model-endpoint-url').value;
    const apiKey = document.getElementById('api-key').value;
    const modelName = document.getElementById('model-name').value;
    const prompt = document.getElementById('prompt').value;
    const openaiResponse = document.getElementById('openai-response');

    try {
        const response = await fetch('/api/openai', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model_endpoint_url: modelEndpointUrl,
                api_key: apiKey,
                model: modelName,
                prompt: prompt
            })
        });

        const result = await response.json();
        openaiResponse.textContent = JSON.stringify(result, null, 2);
    } catch (error) {
        openaiResponse.textContent = 'An error occurred while making the request.';
    }
});

document.getElementById('save-config').addEventListener('click', () => {
    const modelEndpointUrl = document.getElementById('config-model-endpoint-url').value;
    const apiKey = document.getElementById('config-api-key').value;
    const modelName = document.getElementById('config-model-name').value;

    localStorage.setItem('modelEndpointUrl', modelEndpointUrl);
    localStorage.setItem('apiKey', apiKey);
    localStorage.setItem('modelName', modelName);
});

document.getElementById('load-config').addEventListener('click', () => {
    loadConfig();
});

function loadConfig() {
    const modelEndpointUrl = localStorage.getItem('modelEndpointUrl');
    const apiKey = localStorage.getItem('apiKey');
    const modelName = localStorage.getItem('modelName');

    if (modelEndpointUrl) {
        document.getElementById('config-model-endpoint-url').value = modelEndpointUrl;
        document.getElementById('model-endpoint-url').value = modelEndpointUrl;
    }
    if (apiKey) {
        document.getElementById('config-api-key').value = apiKey;
        document.getElementById('api-key').value = apiKey;
    }
    if (modelName) {
        document.getElementById('config-model-name').value = modelName;
        document.getElementById('model-name').value = modelName;
    }
}
