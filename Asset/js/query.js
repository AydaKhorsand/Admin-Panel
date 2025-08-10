$(document).ready(function () 
{
    $('#Setting-Menu').slideUp();
    $('#Power-Menu').slideUp();
});

function OnSettingBtnClick() {
    $('#Setting-Menu').slideToggle();
}
function OnPowerBtnClick() {
    $('#Power-Menu').slideToggle();
}