document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('main-audio');
    const btn = document.getElementById('play-btn');
    let isPlaying = false;

    btn.addEventListener('click', () => {
        if (!isPlaying) {
            audio.play();
            btn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            audio.pause();
            btn.innerHTML = '<i class="fas fa-play"></i>';
        }
        isPlaying = !isPlaying;
    });
});
