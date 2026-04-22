
export function download(filename, content, type) {
    // превращаем строку в data: URL
    // encodeURIComponent для спецсимволов которые могут сломать ссылку
    const url = `data:${type};charset=utf-8,` + encodeURIComponent(content);
    // создаем ссылку
    const a = document.createElement("a");
    a.href = url; // путь ссылки
    a.download = filename; // название файла при скачивании
    a.click(); // скачивание при клике
}

export function exportJSON(obj) {
    download("form.json", JSON.stringify(obj, null, 2), "application/json");
}

// TODO
export function importJSON(event) {
    return new Promise((resolve, reject) => {
        const file = event.target.files[0];
        const reader = new FileReader();

        reader.onload = (e) => {
            resolve(JSON.parse(e.target.result));
        };

        if (file) {
            reader.readAsText(file);
        }else{
            reject(new Error("Invalid file"));
        }
    });
}