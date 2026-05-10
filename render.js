let remaining_time = 300
let timer_running = false

const display_time = document.getElementById('timer')
const start_btn = document.getElementById('start_btn')
const close_btn = document.querySelector('.close')
const ipc = require('electron').ipcRenderer

function closeApp(e){
    e.preventDefault()
    ipc.send('close')
}

close_btn.addEventListener('click',closeApp)

start_btn.addEventListener('click', () => {
    if (timer_running) {
        return
    }

    else {
        timer_running = true
        countdown = setInterval(() => {

            let min = Math.floor(remaining_time / 60)
            let sec = remaining_time % 60

            sec = sec < 10 ? '0' + sec : sec

            display_time.innerText = `${min}:${sec}`

            remaining_time -= 1

            if (remaining_time <= 0){
                remaining_time = 0
                timer_running = false
            }
        }, 1000)
    }


})

