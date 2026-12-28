let language = document.querySelector("#language")

function changeLanguage(){
    if (language.value === "fa") {
        Buttons.forEach (button => {
            button.textContent = "لینک"
        })

        copy.textContent = " کپی لینک 📋"
        open.textContent = " باز کردن لینک 🔗"    

        calculatorHeader.textContent = "ماشین حساب"
        calculatorP.textContent = "یک ماشین حساب نئونی"
        
        rpsHeader.textContent = "سنگ، کاغذ، قیچی"
        rpsP.textContent = "یک بازی سنگ، کاغذ، قیچی کوچک"

        timeHeader.textContent = "زمان و تاریخ"
        timeP.textContent = "پیام بر اساس زمان و تاریخ"

        evenHeader.textContent = "عدد زوج"
        evenP.textContent = "دستگاه تشخیص عدد زوج"

        weekHeader.textContent = "برنامه هفتگی"
        weekP.textContent = "برنامه هفتگی مدرسه من"

        shapesHeader.textContent = "شکل ها"
        shapesP.textContent = "محیط و مساحت شکل ها"

        copyError = "کپی ناموفق بود! ❌"
        copySuccessful = "کپی شد! ✅"

        openLinkError = "لینک باز نشد! ❌"
        openLinkSuccessful = "لینک با موفقیت باز شد! ✅"

        dev.textContent = "ساخته شده توسط علی اصغریان ❤️"

        HTML.lang = "fa"
        HTML.dir = "rtl"
    }else {
        Buttons.forEach(button => {
            button.textContent = "Link"
        })

        copy.textContent = "Copy Links 📋"
        open.textContent = "Open Links 🔗"

        calculatorHeader.textContent = "Calculator"
        calculatorP.textContent = "a neon calculator"

        rpsHeader.textContent = "Rock, Paper, Scissors"
        rpsP.textContent = "a mini rock, paper, scissors"

        timeHeader.textContent = "Time and Date"
        timeP.textContent = "message bound by time and date"

        evenHeader.textContent = "Even Number"
        evenP.textContent = "even number detection device"

        weekHeader.textContent = "Weekly Schedule"
        weekP.textContent = "my school weekly schedule"

        shapesHeader.textContent = "Shapes"
        shapesP.textContent = "perimeter and area of shapes"

        copyError = "Copy failed! ❌"
        copySuccessful = "Copy successful! ✅"
        
        openLinkError = "The link did not open! ❌"
        openLinkSuccessful = "The link opened successfully! ✅"

        dev.textContent = "Development By Ali Asgharian ❤️"

        HTML.lang = "en"
        HTML.dir = "ltr"
    }   
}
language.addEventListener("change", changeLanguage)
changeLanguage()