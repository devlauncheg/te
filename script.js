const card = document.querySelector(".card");
card.style.opacity = "0";
card.style.transform = "translateY(40px)";

window.addEventListener("load", () => {
    setTimeout(() => {
        card.style.transition = "all 0.8s ease";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
    }, 150);
});

const saveBtn = document.querySelector(".action-buttons .btn:last-child");

saveBtn.addEventListener("click", function(e){
    e.preventDefault();

    const vcard = `BEGIN:VCARD
VERSION:3.0
FN:Ahmed Ali
ORG:Freelancer
TITLE:Web Developer
TEL:+201000000000
EMAIL:hello@email.com
END:VCARD`;

    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "contact.vcf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    window.URL.revokeObjectURL(url);
});