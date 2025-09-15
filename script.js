// Case-Sensitive Mapping
const charToNumber = {
    'A': '901', 'B': '902', 'C': '903', 'D': '904', 'E': '905', 'F': '906', 'G': '907', 'H': '908', 'I': '909',
    'J': '910', 'K': '911', 'L': '912', 'M': '913', 'N': '914', 'O': '915', 'P': '916', 'Q': '917', 'R': '918',
    'S': '919', 'T': '920', 'U': '921', 'V': '922', 'W': '923', 'X': '924', 'Y': '925', 'Z': '926',
    'a': '801', 'b': '802', 'c': '803', 'd': '804', 'e': '805', 'f': '806', 'g': '807', 'h': '808', 'i': '809',
    'j': '810', 'k': '811', 'l': '812', 'm': '813', 'n': '814', 'o': '815', 'p': '816', 'q': '817', 'r': '818',
    's': '819', 't': '820', 'u': '821', 'v': '822', 'w': '823', 'x': '824', 'y': '825', 'z': '826',
    '0': '930', '1': '931', '2': '932', '3': '933', '4': '934', '5': '935', '6': '936', '7': '937', '8': '938', '9': '939',
    ' ': '940', '.': '941', ',': '942', '!': '943', '?': '944', '@': '945', '#': '946', '$': '947', '%': '948', '&': '949'
};
const numberToChar = Object.fromEntries(Object.entries(charToNumber).map(([k,v]) => [v, k]));

// Shift Cipher Functions
function caesarShift(text, shift) {
    const result = [];
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        if (char >= 'A' && char <= 'Z') {
            let code = ((char.charCodeAt(0) - 65 + shift + 26) % 26) + 65;
            result.push(String.fromCharCode(code));
        } else if (char >= 'a' && char <= 'z') {
            let code = ((char.charCodeAt(0) - 97 + shift + 26) % 26) + 97;
            result.push(String.fromCharCode(code));
        } else if (char >= '0' && char <= '9') {
            let code = ((char.charCodeAt(0) - 48 + shift + 10) % 10) + 48;
            result.push(String.fromCharCode(code));
        } else {
            result.push(char);
        }
    }
    return result.join('');
}

// Main Functions
function encryptText() {
    const text = document.getElementById('inputText').value;
    const type = document.getElementById('encryptionType').value;
    const shift = parseInt(document.getElementById('shift').value) || 0;
    let result = '';

    if (type === 'shift') {
        result = caesarShift(text, shift);
    } else if (type === 'case') {
        for (let char of text) {
            result += charToNumber[char] || '000';
        }
    }

    document.getElementById('outputText').value = result;
}

function decryptText() {
    const text = document.getElementById('inputText').value;
    const type = document.getElementById('encryptionType').value;
    const shift = parseInt(document.getElementById('shift').value) || 0;
    let result = '';

    if (type === 'shift') {
        result = caesarShift(text, -shift);
    } else if (type === 'case') {
        for (let i = 0; i < text.length; i += 3) {
            let number = text.substr(i, 3);
            result += numberToChar[number] || '?';
        }
    }

    document.getElementById('outputText').value = result;
}

function copyText() {
    const output = document.getElementById('outputText');
    output.select();
    output.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(output.value)
        .then(() => {
            console.log("copide");
        })
        .catch(err => {
            console.error("Failed to copy!", err);
        });
}
