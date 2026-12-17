let isStarted = false
const submitButton = document.getElementById("submit")

const testFunc = () => {
    if (document.getElementById("num1").value.length === 3) {
        document.getElementById("num2").focus()
    }
    if (document.getElementById("num2").value.length === 4) {
        document.getElementById("num3").focus()
    }
    if (document.getElementById("num3").value.length === 4) {
        document.getElementById("checkNumButton").disabled = false
        document.getElementById("checkNumButton").style.color = "rgba(0, 104, 255, 1)";
        document.getElementById("checkNumButton").style.cursor = "pointer";
        document.getElementById("checkNumButton").focus()
    }
}

const createToken = () => {
    const checkNumButton = document.getElementById("checkNumButton")
    const checkNumButton2 = document.getElementById("checkNumButton2")
    const checkNum = document.getElementById("checkNum")
    checkNum.innerText = String(Math.floor(Math.random() * 1000000)).padStart(6, "0")
    checkNumButton.disabled = true
    checkNumButton.style.cursor = "default";
    checkNumButton.style.color = "rgba(210, 210, 210, 1)";
    checkNumButton2.disabled = false
    checkNumButton2.style.cursor = "pointer";
    checkNumButton2.style.color = "white";
    checkNumButton2.style.backgroundColor = "rgba(0, 104, 255, 1)";

    let time = 3

    if (isStarted === false) {
        isStarted = true
        timerID1 = setInterval(function () {
            if (time >= 0) {
                let Min = Math.floor(time / 60)
                let Sec = String(time % 60).padStart(2, "0")
                document.getElementById("time").innerText = `${Min}:${Sec}`
                time = time - 1
            } else {
                document.getElementById("checkNumButton2").disabled = true
                document.getElementById("checkNumButton2").style.cursor = "default";
                clearInterval(timerID1)
                isStarted = false
                checkNumButton2.style.color = "rgba(210, 210, 210, 1)";
                checkNumButton2.style.backgroundColor = "white";
                checkNum.innerText = "000000"
                document.getElementById("time").innerText = "3:00"
                checkNumButton.disabled = false
                checkNumButton.style.cursor = "pointer";
                checkNumButton.style.color = "rgba(0, 104, 255, 1)";
            }
        }, 1000)
    } else {
        isStarted = false
        clearInterval(timerID1)
        createToken()
    }
}

const tokenConfirmed = () => {
    if (true) {
        alert("인증 성공!")
        clearInterval(timerID1)
        document.getElementById("checkNumButton2").disabled = true
        document.getElementById("checkNumButton2").style.cursor = "default";
        document.getElementById("checkNumButton2").style.color = "rgba(210, 210, 210, 1)";
        document.getElementById("checkNumButton2").style.backgroundColor = "white";
        document.getElementById("checkNumButton").value = "인증 완료"
        submitButton.disabled = false
        submitButton.style.cursor = "pointer";
        submitButton.style.color = "rgba(0, 104, 255, 1)";
        submitButton.style.border = "1px solid rgba(0, 104, 255, 1)";
    }
}

const submit = () => {
    if (submitCheck()) {
        alert("가입을 완료했습니다.")
    }
}

const submitCheck = () => {
    const isEmailFull = document.getElementById("emailBox")
    const isNameFull = document.getElementById("nameBox")
    const isPwd1Full = document.getElementById("pwdBox1")
    const isPwd2Full = document.getElementById("pwdBox2")
    const isResidentSelected = document.getElementById("residentSelectBox")
    const isGenderSelected = document.getElementById("genderBox")

    let isAllGreen = true

    if (!isEmailFull.children[0].value) {
        isEmailFull.children[1].innerText = "이메일이 입력되지 않았습니다."
        isAllGreen = false
    } else if (!isEmailFull.children[0].value.includes("@")) {
        isEmailFull.children[1].innerText = "@ 가 포함되어야 합니다."
        isAllGreen = false
    } else {
        isEmailFull.children[1].innerText = ""
    }

    if (!isNameFull.children[0].value) {
        isNameFull.children[1].innerText = "이름이 입력되지 않았습니다."
        isAllGreen = false
    } else {
        isNameFull.children[1].innerText = ""
    }

    if (!isPwd1Full.children[0].value) {
        isPwd1Full.children[1].innerText = "비밀번호가 입력되지 않았습니다."
        isAllGreen = false
    } else {
        isPwd1Full.children[1].innerText = ""
    }

    if (!isPwd2Full.children[0].value) {
        isPwd2Full.children[1].innerText = "비밀번호가 입력되지 않았습니다."
        isAllGreen = false
    } else if (isPwd1Full.children[0].value != isPwd2Full.children[0].value) {
        isPwd2Full.children[1].innerText = "비밀번호가 일치하지 않습니다."
        isAllGreen = false
    } else {
        isPwd2Full.children[1].innerText = ""
    }

    if (isResidentSelected.children[0].value === "1") {
        isResidentSelected.children[1].innerText = "지역을 선택하지 않았습니다."
        isAllGreen = false
    } else {
        isResidentSelected.children[1].innerText = ""
    }

    if (!isGenderSelected.children[0].children[0].checked && !isGenderSelected.children[0].children[2].checked) {
        isGenderSelected.children[1].innerText = "성별을 선택하지 않았습니다."
        isAllGreen = false
    } else {
        isGenderSelected.children[1].innerText = ""
    }

    return isAllGreen
}

