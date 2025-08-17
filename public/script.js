document.addEventListener('DOMContentLoaded', () => {
    const fileList = document.getElementById('file-list');

    fetch('/files')
        .then(response => response.json())
        .then(files => {
            fileList.innerHTML = '';
            files.forEach(file => {
                const fileElement = document.createElement('div');
                fileElement.textContent = file;
                fileList.appendChild(fileElement);
            });
        });
});
