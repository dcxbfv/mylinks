let copyOrOpen = document.querySelector("#copyOrOpen")

function showToast(message) {
    toast.textContent = message
    toast.classList.add("show")

    setTimeout(() => {
        toast.classList.remove("show")
    }, 3000)
}

async function copyLink(text) {
    try {
        await navigator.clipboard.writeText(text)
        showToast(copySuccessful)
    }
    catch (error){
        showToast(copyError)
    }
}

function openLink(text) {
    const newTab = window.open(text, "_blank")

    if(newTab){
        showToast(openLinkSuccessful)
    }else {
        showToast(openLinkError)
    }
}

function copyAndOpen(link) {
    if (copyOrOpen.value === "copy"){
        copyLink(link)
    }else {
        openLink(link)
    }
}

function links() {
    calculatorBtn.onclick = () => copyAndOpen(calculatorLink)
    rpsBtn.onclick = () => copyAndOpen(rpsLink)
    timeBtn.onclick = () => copyAndOpen(timeLink)
    evenBtn.onclick = () => copyAndOpen(evenLink)
    weekBtn.onclick = () => copyAndOpen(weekLink)
    shapesBtn.onclick = () => copyAndOpen(shapesLink)

    calculatorBtn.dataset.message = calculatorLink
    rpsBtn.dataset.message = rpsLink
    timeBtn.dataset.message = timeLink
    evenBtn.dataset.message = evenLink
    weekBtn.dataset.message = weekLink
    shapesBtn.dataset.message = shapesLink
}

links()
