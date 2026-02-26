const inputName = document.getElementById('input-name');
const inputRole = document.getElementById('input-role');
const inputDepartment = document.getElementById('input-department');
const btnGerar = document.getElementById('btn-gerar');

const badgeName = document.getElementById('badge-name');
const badgeRole = document.getElementById('badge-role');
const badgeDepartment = document.getElementById('badge-department');
const badgeElement = document.getElementById('badge');

btnGerar.addEventListener('click', function() {
    
    badgeName.textContent = inputName.value;
    badgeRole.textContent = inputRole.value;
    badgeDepartment.textContent = inputDepartment.value;

    if (inputDepartment.value === 'Design') {
        badgeElement.style.backgroundColor = '#d1aaff';
    } 
    else if (inputDepartment.value === 'Desenvolvimento') {
        badgeElement.style.backgroundColor = '#add8e6';
    } 
    else {
        badgeElement.style.backgroundColor = 'white';
    }

    badgeElement.style.border = '4px solid #ca26caff';
});