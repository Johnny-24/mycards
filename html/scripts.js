document.addEventListener('DOMContentLoaded', function(){
    const $cards = document.querySelectorAll(".card")
    const $modalDetail = document.querySelector("#modal-detail")
    const $closeModalDetail = document.querySelector("#modal-detail-close")
    const $addCard = document.querySelector("#add-card")
    const $controlsBtn = document.querySelectorAll(".controls__btn")

    $cards.forEach(item => {
        item.addEventListener("click", function () {
            $modalDetail.style.display="flex"
        })
    })

    $closeModalDetail.addEventListener("click", function () {
        $modalDetail.style.display="none"
    })

    $addCard.addEventListener("click", function () {
        window.location.href = '/add.html'
    })

    $controlsBtn.forEach(item => {
        item.addEventListener("click", function (e) {
            e.stopPropagation()
            $controlsBtn.forEach(j => {
                j.classList.remove("active")
            })

            item.classList.add("active")
        })
    })
});