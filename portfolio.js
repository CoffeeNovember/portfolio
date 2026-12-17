const hamburgerBtn = document.getElementById('hamburger-btn');
const menu = document.getElementById('menu');
const unlockBtn = document.getElementById("unlock-btn")
const unlockImg = document.getElementById("lock")
const heroBackground = document.getElementById("heroBackground")
const heroContent = document.getElementById("heroContent")
const aboutBackground = document.getElementById("about")

const skills = document.getElementById("skills")


// 햄버거 버튼 동작
hamburgerBtn.addEventListener('click', () => {
    menu.classList.toggle('active');
});

// 스크롤 시 이벤트 동작
addEventListener("scroll", () => {
    if (aboutBackground.style.opacity < 1) {
        const startY = 100
        const endY = 600
         
        const progress = Math.max(Math.min((scrollY - startY) / (endY - startY), 1), 0)

        aboutBackground.style.opacity = progress
        // console.log(aboutBackground.style.opacity)
    }
    if (skills.style.opacity < 1) {
        const startY1 = 600
        const endY1 = 1100

        const progress1 = Math.max(Math.min((scrollY - startY1) / (endY1 - startY1), 1), 0)

        skills.style.opacity = progress1
    }
})

// hero 파트 오픈시 동작
const unlockHero = () => {
    unlockBtn.disabled = true;
    unlockBtn.style.cursor = "default"
    unlockImg.style.display = "none"

    heroBackground.classList.add("unlock")
    // heroContent.children[1].classList.add("introduce")
}

// about 카드 오픈시 동작
const aboutCardOpen = (value) => {
    // 어떤 버튼이 클릭됐는지
    let thisBtn = document.getElementById(value.currentTarget.id)
    let thisLoading = thisBtn.children[0]

    // 버튼 비활성
    thisBtn.disabled = true
    thisBtn.style.cursor = "default"
    thisBtn.style.visibility = "hidden"

    // 부모 접근->다른 자식 접근 식으로 배경 주기
    const thisBackground = thisBtn.parentElement.querySelector(".boxBackground")
    thisBackground.style.transition = "transform 3s"
    thisBackground.style.transitionTimingFunction = "linear"
    thisBackground.style.transform = "translateY(-100%)"

    // 로딩 화면 등록/표시
    thisLoading.style.display = "block"
    thisLoading.style.visibility = "visible"

    // 로딩 진행도
    let progressNum = 0

    // 로딩 진행 증가 및 완료시 로딩창 삭제, 내용 가시화
    const timer = setInterval(() => {
        if (progressNum < 100) {
            progressNum += 1
            thisLoading.children[0].innerText = `${progressNum}%`
        } else {
            clearInterval(timer)
            thisBtn.style.display = "none"

            thisBackground.children[0].style.transition = "opacity 1s"
            thisBackground.children[0].style.opacity = 1
            thisBackground.children[0].classList.toggle("active")
        }
    }, 30)

    // 버튼 호버링 종료
    thisBtn.style.animation = "none"

    // 배경 주는건데 아이디로 하면 하나씩 다 만들어야 함
    // const boxBackground = document.getElementById("boxBackground")
    // boxBackground.style.transition = "transform 3s"
    // boxBackground.style.transitionTimingFunction = "linear"
    // boxBackground.style.transform = "translateY(-100%)"
    // thisBtn 형제 요소에 접근하는 방법이 필요할 듯?
}

let wordTimer = null
const skillContent1 =
`3학년 과정에서 SQL을 배웠습니다.
`
const skillContent2 =
`2학년 과정에서 JAVA를 배웠습니다.
`
const skillContent3 =
`독학하여 pandas 까지 다룰 수 있습니다.
`
// 변경하고자 하는 문자열이 든 요소와, 변경하고자 하는 문자열dl 담긴 변수을 넘길 것
const wordWriter = (value, line) => {
    const thisOne = value
    const sentence = line
    let lineSelect = 0

    wordTimer = setInterval(() => {
        if (lineSelect < sentence.length) {
            thisOne.innerText = thisOne.innerText + sentence[lineSelect]
            lineSelect += 1
        } else {
            clearInterval(wordTimer)
        }
    }, 30)
}
const revealSkillContent = (value) => {
    const thisOne = value.currentTarget
    const skillContent = thisOne.children[1]
    const skillImg = thisOne.children[0]

    // skillContent.style.display = "block"
    if (thisOne.id === "skillBox1") {
        wordWriter(skillContent, skillContent1)
    }
    if (thisOne.id === "skillBox2") {
        wordWriter(skillContent, skillContent2)
    }
    if (thisOne.id === "skillBox3") {
        wordWriter(skillContent, skillContent3)
    }
    skillImg.classList.toggle("active")
}
const hideSkillContent = (value) => {
    const thisOne = value.currentTarget
    const skillContent = thisOne.children[1]
    const skillImg = thisOne.children[0]

    clearInterval(wordTimer)
    skillContent.innerText = ""
    skillImg.classList.toggle("active")
    // skillContent.style.display = "none"
}

// projects tab 기능
const tabs = document.querySelectorAll('.tab')

tabs.forEach(btns => {    
    btns.addEventListener('click', () => {
        tabs.forEach(btns => {
            btns.classList.remove('active')
        })
        btns.classList.toggle('active')
        //함수에 자기 넣어서 토스
        changeWindow(btns)
    })    
});

// projectWindow 기능
const projectWindow = document.getElementById("projectWindow")

const changeWindow = (e) => {
    if (e.id === 'tab1') {
        projectWindow.src = './project1/project1.html'
    }
    if (e.id === 'tab2') {
        projectWindow.src = './project2/project2.html'
    }
    if (e.id === 'tab3') {
        projectWindow.src = './project3/project3.html'
    }
}

// btns.addEventListener('click', () => {
//     document.querySelectorAll('.tab').style.backgroundColor = "#1a1a1a"
//     btns.style.backgroundColor = "red"
// })
