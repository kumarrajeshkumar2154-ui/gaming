// भविष्य में गेम कार्ड पर क्लिक करने पर अलर्ट दिखाने जैसी इंटरएक्टिविटी जोड़ सकते हैं
document.addEventListener('DOMContentLoaded', function() {
    console.log('खेलो गेम्स वेबसाइट तैयार है!');

    const playButtons = document.querySelectorAll('.play-btn');
    playButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            // यहाँ बाद में और लॉजिक जोड़ सकते हैं, जैसे गेम लोड होने से पहले संदेश दिखाना
            console.log('खेल शुरू करने का लिंक: ', this.href);
        });
    });
});