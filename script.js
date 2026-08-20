const documentType =
    document.getElementById("documentType");

const nameInput =
    document.getElementById("name");

const dobInput =
    document.getElementById("dob");

const idNumberInput =
    document.getElementById("idNumber");

const photoInput =
    document.getElementById("photo");

const generateBtn =
    document.getElementById("generateBtn");

const printBtn =
    document.getElementById("printBtn");


const cardTitle =
    document.getElementById("cardTitle");

const cardSubtitle =
    document.getElementById("cardSubtitle");

const previewName =
    document.getElementById("previewName");

const previewDob =
    document.getElementById("previewDob");

const previewId =
    document.getElementById("previewId");

const previewPhoto =
    document.getElementById("previewPhoto");

const footerText =
    document.getElementById("footerText");


/* Generate demo number */

function generateDemoNumber(type) {

    const random =
        Math.floor(
            1000 +
            Math.random() * 9000
        );

    const random2 =
        Math.floor(
            1000 +
            Math.random() * 9000
        );

    if (type === "pan") {

        return `DEMO-PAN-${random}-${random2}`;

    }

    return `DEMO-AADHAAR-${random}-${random2}`;
}


/* Format date */

function formatDate(dateValue) {

    if (!dateValue) {
        return "DD/MM/YYYY";
    }

    const date =
        new Date(dateValue);

    const day =
        String(date.getDate()).padStart(2, "0");

    const month =
        String(date.getMonth() + 1).padStart(2, "0");

    const year =
        date.getFullYear();

    return `${day}/${month}/${year}`;
}


/* Update document type */

function updateDocumentType() {

    const type =
        documentType.value;

    if (type === "pan") {

        cardTitle.textContent =
            "INCOME TAX DEPARTMENT";

        cardSubtitle.textContent =
            "SAMPLE PAN CARD";

        footerText.textContent =
            "PAN SAMPLE";

    } else {

        cardTitle.textContent =
            "IDENTITY DOCUMENT";

        cardSubtitle.textContent =
            "SAMPLE AADHAAR CARD";

        footerText.textContent =
            "AADHAAR SAMPLE";
    }


    idNumberInput.value =
        generateDemoNumber(type);

    generatePreview();
}


/* Generate preview */

function generatePreview() {

    const name =
        nameInput.value.trim();

    const dob =
        formatDate(dobInput.value);

    const idNumber =
        idNumberInput.value.trim();


    previewName.textContent =
        name || "YOUR NAME";

    previewDob.textContent =
        dob;

    previewId.textContent =
        idNumber ||
        generateDemoNumber(
            documentType.value
        );
}


/* Photo preview */

photoInput.addEventListener(
    "change",
    function () {

        const file =
            this.files[0];

        if (!file) {
            return;
        }

        const reader =
            new FileReader();

        reader.onload =
            function (event) {

                previewPhoto.src =
                    event.target.result;

                previewPhoto.style.display =
                    "block";
            };

        reader.readAsDataURL(file);
    }
);


/* Generate button */

generateBtn.addEventListener(
    "click",
    function () {

        generatePreview();

        alert(
            "Sample document preview updated."
        );
    }
);


/* Document type */

documentType.addEventListener(
    "change",
    updateDocumentType
);


/* Live preview */

nameInput.addEventListener(
    "input",
    generatePreview
);

dobInput.addEventListener(
    "change",
    generatePreview
);

idNumberInput.addEventListener(
    "input",
    generatePreview
);


/* Print / PDF */

printBtn.addEventListener(
    "click",
    function () {

        window.print();

    }
);


/* Initial setup */

updateDocumentType();
