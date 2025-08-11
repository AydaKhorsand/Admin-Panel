$(document).ready(function () {
    // بستن المان‌های visible هنگام کلیک بیرون
    $(document).click(function () {
        $(".visible-element:visible").hide();
    });

    $(".my-btn").click(function (event) {
            event.stopPropagation();
    });

    $(".visible-element").click(function (event) {
        event.stopPropagation();
    });
});

function OnSlideBtnClick(elementId) {
    $(elementId).slideToggle();
}
function OnFadeBtnClick(element) { //it effect must change
    $(element).fadeToggle(100);
}
function OpenSubmenuBtn(idNumber) {
    $(".submenu-" + idNumber).fadeToggle(100);
}
