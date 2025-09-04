const player = {
  NEXT: 1,
  PREV: -1,
  timeToPrev: 2,
  playlist: document.querySelector(".playlist"),
  songTitle: document.querySelector(".song-title"),
  songArtist: document.querySelector(".song-artist"),
  thumbSong: document.querySelector(".cd-thumb"),
  audio: document.querySelector("#audio"),
  playIcon: document.querySelector("#icon-play"),
  nextIcon: document.querySelector(".btn-next"),
  prevIcon: document.querySelector(".btn-prev"),
  progress: document.querySelector("#progress"),
  currentTime: document.querySelector(".current-time"),
  totalTime: document.querySelector(".total-time"),
  repeatIcon: document.querySelector(".btn-repeat"),
  shuffleIcon: document.querySelector(".btn-random"),
  songList: document.querySelectorAll(".song"),
  cd: document.querySelector(".cd"),
  volume: document.querySelector("#volume"),
  volumeIcon: document.querySelector(".btn-volume"),
  icons: document.querySelectorAll(".fas"),
  btns: document.querySelectorAll(".btn"),
  // Mảng chứa các bài hát
  songs: [
    {
      id: 1,
      name: "Kho Báu (with Rhymastic)",
      path: "./musics/songs/nhac1.mp3",
      artist: "Rhymastic và Trọng Hiếu",
      pathThumb: "./musics/thumbs/image1.png",
    },
    {
      id: 2,
      name: "NÉT",
      path: "./musics/songs/nhac2.mp3",
      artist: "Cường Seven, Phan Đinh Tùng, Bằng Kiều",
      pathThumb: "./musics/thumbs/image2.png",
    },
    {
      id: 3,
      name: "Yêu Em Dài Lâu - Yêu 5",
      path: "./musics/songs/nhac3.mp3",
      artist: "Cường Seven, (S)TRONG",
      pathThumb: "./musics/thumbs/image3.png",
    },
    {
      id: 4,
      name: "Nơi Này Có Anh",
      path: "./musics/songs/nhac4.mp3",
      artist: "M-TP",
      pathThumb: "./musics/thumbs/image4.png",
    },
    {
      id: 5,
      name: "Âm Thầm Bên Em",
      path: "./musics/songs/nhac5.mp3",
      artist: "M-TP",
      pathThumb: "./musics/thumbs/image5.png",
    },
  ],
  historySong: [],
  currentIndex: Number(localStorage.getItem("currentIndex")) | 0,
  isScrolling: false,
  isRepeat: localStorage.getItem("isRepeat") === "true",
  isShuffle: localStorage.getItem("isShuffle") === "true",
  getCurrentSong() {
    return this.songs[this.currentIndex];
  },
  loadCurrentSong() {
    const currentSong = this.getCurrentSong(this.currentIndex);
    this.songTitle.textContent = currentSong.name;
    this.songArtist.textContent = currentSong.artist;
    this.audio.src = currentSong.path;
    this.thumbSong.style.backgroundImage = `url("${currentSong.pathThumb}")`;
  },
  addToHistory(index) {
    // Nếu đã phát hết tất cả bài thì reset
    if (this.historySong.length === this.songs.length) {
      this.historySong = [];
    }

    // Thêm index nếu chưa có trong history
    if (!this.historySong.includes(index)) {
      this.historySong.push(index);
    }
  },
  getRandomSong() {
    // Nếu đã phát hết tất cả bài thì reset
    if (this.historySong.length === this.songs.length) {
      this.historySong = [];
    }

    let index;
    do {
      index = Math.floor(Math.random() * this.songs.length);
    } while (this.historySong.includes(index));

    return index;
  },
  changeIndexSong(step) {
    if (!this.isShuffle) {
      this.currentIndex =
        (this.currentIndex + step + this.songs.length) % this.songs.length;
    } else {
      this.currentIndex = this.getRandomSong();
    }

    // Bất kể shuffle hay không thì đều lưu vào history
    this.addToHistory(this.currentIndex);
    localStorage.setItem("currentIndex", this.currentIndex);
    this.loadCurrentSong();
    this.render();
    this.audio.play();
  },
  formatTime(sec) {
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  },
  init() {
    // Task 1
    // Task 2
    // Task ...
    // Tai bai hat hien tai

    this.loadCurrentSong();
    // Xu ly su kien DOM
    // Xu ly su kien click button play/pause
    this.playIcon.addEventListener("click", () => {
      if (this.audio.paused) this.audio.play();
      else this.audio.pause();
    });

    // Xu ly su kien trang thai icon play/pause
    this.audio.addEventListener("play", () => {
      this.playIcon.classList.remove("fa-play");
      this.playIcon.classList.add("fa-pause");
    });
    this.audio.addEventListener("pause", () => {
      this.playIcon.classList.remove("fa-pause");
      this.playIcon.classList.add("fa-play");
    });

    // Xu ly su kien next & prev song
    this.nextIcon.addEventListener("click", () =>
      this.changeIndexSong(this.NEXT)
    );
    this.prevIcon.addEventListener("click", () => {
      if (this.audio.currentTime < this.timeToPrev)
        this.changeIndexSong(this.PREV);
      else this.audio.currentTime = 0;
    });
    document.addEventListener("keydown", (e) => {
      if (e.code === "Space") {
        if (this.audio.paused) this.audio.play();
        else this.audio.pause();
      }
      if(e.code==="ArrowRight"){
        this.changeIndexSong(this.NEXT);
      }
      if(e.code==="ArrowLeft"){
        this.changeIndexSong(this.PREV);
      }
    });

    // Xu ly khi audio load xong metadata
    this.audio.addEventListener("loadedmetadata", () => {
      this.progress.max = Math.floor(this.audio.duration);
      this.totalTime.textContent = this.formatTime(
        Math.floor(this.audio.duration)
      );
    });

    // Xu ly timeupdate
    this.audio.addEventListener("timeupdate", () => {
      if (!this.isScrolling) {
        this.progress.value = Math.floor(this.audio.currentTime);
        this.currentTime.textContent = this.formatTime(
          Math.floor(this.audio.currentTime)
        );
        const percent = (this.progress.value / this.progress.max) * 100;
        this.progress.style.setProperty("--progress", percent + "%");
      }
    });

    // Xu ly volume
    this.volume.addEventListener("input", () => {
      this.audio.volume = this.volume.value;
      this.volume.style.setProperty("--volume", this.volume.value * 100 + "%");
    });

    this.volumeIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      this.volume.classList.toggle("active");
      this.volumeIcon.classList.toggle("active");
    });

    // Xu ly scroll progress theo thời gian thực
    this.progress.addEventListener("mousedown", () => {
      this.isScrolling = true;
    });

    this.progress.addEventListener("mouseup", () => {
      this.audio.currentTime = this.progress.value;
      this.isScrolling = false;
    });

    this.progress.addEventListener("input", () => {
      this.currentTime.textContent = this.formatTime(
        Math.floor(this.progress.value)
      );
      const percent = (this.progress.value / this.progress.max) * 100;
      this.progress.style.setProperty("--progress", percent + "%");
    });

    // Xu ly khi end song
    this.audio.addEventListener("ended", () => {
      this.isRepeat ? this.audio.play() : this.changeIndexSong(this.NEXT);
    });

    // Xu ly repeat
    this.repeatIcon.classList.toggle("active", this.isRepeat);
    this.repeatIcon.addEventListener("click", () => {
      this.isRepeat = !this.isRepeat;
      localStorage.setItem("isRepeat", this.isRepeat);
      this.repeatIcon.classList.toggle("active", this.isRepeat);
    });

    // Xu ly shuffle
    this.shuffleIcon.classList.toggle("active", this.isShuffle);
    this.shuffleIcon.addEventListener("click", () => {
      this.isShuffle = !this.isShuffle;
      localStorage.setItem("isShuffle", this.isShuffle);
      this.shuffleIcon.classList.toggle("active", this.isShuffle);
    });

    // Xu ly quay dia CD
    this.audio.addEventListener("play", () => {
      this.cd.style.animation = "rotateCD 5s linear infinite";
      this.cd.style.animationPlayState = "running";
    });
    this.audio.addEventListener("pause", () => {
      this.cd.style.animationPlayState = "paused";
    });
    this.audio.addEventListener("end", () => {
      this.cd.style.animationPlayState = "paused";
    });

    // Xu ly volume

    // Xử lý click ra ngoài để tắt volume
    document.addEventListener("click", (e) => {
      if (
        !this.volume.contains(e.target) &&
        !this.volumeIcon.contains(e.target)
      ) {
        this.volume.classList.remove("active");
        this.volumeIcon.classList.remove("active");
      }
    });

    // Xu ly btns & icons
    this.icons.forEach((icon) => {
      icon.addEventListener("click", () => {
        icon.classList.add("clicked");
        setTimeout(() => {
          icon.classList.remove("clicked");
        }, 300);
      });
    });

    this.btns.forEach((btn) => {
      btn.addEventListener("mouseover", () => {
        btn.style.cursor = "pointer";
      });
    });

    // Xy lu time tren progress
    // Render danh sách songs
    this.render();
  },
  render() {
    // 1. Render danh sách các bài hát từ "songs"
    // 2. Sử dụng innerHTML
    const html = this.songs
      .map((song, index) => {
        return `<div class="song ${this.currentIndex == index ? "active" : ""}">
                    <div
                        class="thumb"
                        style="
                            background-image: url(${song.pathThumb});
                        "
                    ></div>
                    <div class="body">
                        <h3 class="title">${song.name}</h3>
                        <p class="author">${song.artist}</p>
                    </div>
                    <div class="option">
                        <i class="fas fa-ellipsis-h"></i>
                    </div>
                </div>`;
      })
      .join("");
    this.playlist.innerHTML = html;
    this.volume.style.setProperty("--volume", this.volume.value * 100 + "%");

    // Xu ly click song
    document.querySelectorAll(".song").forEach((songEl, index) => {
      songEl.addEventListener("click", () => {
        this.currentIndex = index;
        this.loadCurrentSong();
        this.render();
        this.audio.play();
      });
    });
  },
};

// Khởi tạo player
player.init();
