
function sendWhatsApp() {

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;

    // تحقق من البيانات
    if (name === "" || phone === "" || date === "" || time === "") {
        alert("من فضلك املى كل البيانات");
        return;
    }

    // تكوين الرسالة
    let message = `حجز جديد:
الاسم: ${name}
رقم المريض: ${phone}
التاريخ: ${date}
الوقت: ${time}`;

    // تحويل الرسالة لـ URL
    let encodedMessage = encodeURIComponent(message);

    // رقم الواتساب (بكود الدولة)
    let whatsappNumber = "201068058892";

    // إنشاء الرابط
    let url = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // فتح واتساب
    window.open(url, "_blank");
}