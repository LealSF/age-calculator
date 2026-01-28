const { DateTime } = luxon;
const form = document.getElementById('cal-form');
const resultDiv = document.getElementById('result');
let selectedData = null;

const picker = datepicker('#birth-date', {
    formatter: (input, date) => {
        input.value = date.toDateString();
        selectedData = date;
    },
    maxDate: new Date(),
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if(!selectedData) {
        resultDiv.classList.add("wrong");
        resultDiv.textContent = "You Must fill the date";
        return;
    }

    let formatDate = DateTime.fromJSDate(selectedData);
    const today = DateTime.now().startOf("day");
    
    let countYear = today.year - formatDate.year;
    let countMonths = today.month - formatDate.month;
    let countDays = today.day - formatDate.day;

    if(countDays < 0) {
        const prevMonth = today.minus({ countMonths: 1 });
        countDays += prevMonth.daysInMonth;
        countMonths -= 1;
    }

    if (countMonths < 0) {
        countMonths += 12;
        countYear -= 1;
    }

    resultDiv.textContent = `Umur kamu ${countYear} tahun, ${countMonths} bulan, ${countDays} Hari`;

    form.reset();
});