// Circle Chart
const cch = document.getElementById('CirChart');
new Chart(cch, {
    type: 'doughnut',
    data: {
        labels: ['Store Sale', 'Online Sale', 'Mail Sale'],
        datasets: [{
            label: ' ',
            data: [12, 19, 3],
            backgroundColor: [
                'rgb(255, 99, 132)',
                'rgb(54, 162, 235)',
                'rgb(255, 206, 86)'
            ],
            borderColor: [
                'rgb(255, 99, 132)',
                'rgb(54, 162, 235)',
                'rgb(255, 206, 86)'
            ],
            borderWidth: 1,
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
            },
            title: {
                display: true,
                text: ''
            }
        }
    }
});


// Bar Chart
const bch = document.getElementById('BarChart');
new Chart(bch, {
    type: 'bar',
    data: {
        labels: ['2010', '2011', '2012', '2013', '2014', '2015'],
        datasets: [{
            label: '',
            data: [20, 80, 60, 30, 70, 30, 80],
            borderWidth: 0,
            backgroundColor: "#188ae2",
        }]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

// Line Chart
const lch = document.getElementById('LineChart');
new Chart(lch, {
    type: 'line',
    data: {
        labels: ['2010', '2011', '2012', '2013', '2014', '2015'],
        datasets: [{
            label: '',
            data: [20, 80, 60, 30, 70, 30, 80],
            borderWidth: 3,
            borderColor: "#3cc875",
            tension: 0.1,
        }],


    },
    options: {
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});