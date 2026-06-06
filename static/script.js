async function translateText() {

    let text =
        document.getElementById("inputText").value;

    let source =
        document.getElementById("sourceLang").value;

    let target =
        document.getElementById("targetLang").value;

    let response = await fetch('/translate', {
        method: 'POST',
        headers: {
            'Content-Type':'application/json'
        },
        body: JSON.stringify({
            text,
            source,
            target
        })
    });

    let data = await response.json();

    document.getElementById("outputText").value =
        data.translated;
}

function copyText(){

    let text =
        document.getElementById("outputText");

    text.select();

    navigator.clipboard.writeText(text.value);

    alert("Copied!");
}