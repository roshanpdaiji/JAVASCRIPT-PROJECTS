let progress = document.getElementById("progress");
let song = document.getElementById("song");
let ctrlIcon = document.getElementById("ctrlIcon"); // ✅ match HTML

song.onloadedmetadata = function () {
  progress.max = song.duration;
  progress.value = song.currentTime;
};

function playPause() {
  if (!ctrlIcon) return;

  if (song.paused) {
    song.play();
    ctrlIcon.src = "https://www.iconarchive.com/download/i135364/microsoft/fluentui-emoji-mono/Pause-Button.1024.png"; // pause icon
  } else {
    song.pause();
    ctrIcon.src = "https://www.iconarchive.com/download/i135368/microsoft/fluentui-emoji-mono/Play-Button.1024.png"; // play icon
  }
}

// Update progress bar every 500ms
setInterval(() => {
  progress.value = song.currentTime;
}, 500);

// Seek when progress bar changes
progress.onchange = function () {
  song.currentTime = progress.value;
  song.play();
};
