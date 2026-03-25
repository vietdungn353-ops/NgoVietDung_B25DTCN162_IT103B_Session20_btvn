
let songs = JSON.parse(localStorage.getItem("songs")) || [];
let editId = null;

const titleInput = document.getElementById("title");
const artistInput = document.getElementById("artist");
const submitBtn = document.getElementById("submitBtn");
const formTitle = document.getElementById("formTitle");
const songTable = document.getElementById("songTable");
const searchInput = document.getElementById("search");

function renderSongs(data = songs) {
    songTable.innerHTML = "";

    data.forEach((song, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${song.title}</td>
                <td>${song.artist}</td>
                <td>
                    <button onclick="editSong(${song.id})">Sửa</button>
                    <button onclick="deleteSong(${song.id})">Xóa</button>
                </td>
            </tr>
        `;
        songTable.innerHTML += row;
    });
}

function handleSubmit() {
    const title = titleInput.value.trim();
    const artist = artistInput.value.trim();

    if (title === "" || artist === "") {
        alert("Vui lòng nhập đầy đủ tên bài hát và ca sĩ!");
        return;
    }

    if (editId === null) {
        const newSong = {
            id: Date.now(),
            title: title,
            artist: artist
        };
        songs.push(newSong);
    } else {
        songs = songs.map(song => {
            if (song.id === editId) {
                return { ...song, title: title, artist: artist };
            }
            return song;
        });
        resetForm();
    }

    saveAndRender();
    titleInput.value = "";
    artistInput.value = "";
}

function editSong(id) {
    const song = songs.find(s => s.id === id);
    if (song) {
        titleInput.value = song.title;
        artistInput.value = song.artist;

        editId = id;
        formTitle.innerText = "🎵 Sửa bài hát";
        submitBtn.innerText = "Cập nhật";
    }
}

function deleteSong(id) {
    if (confirm("Bạn có chắc chắn muốn xóa bài hát này không?")) {
        songs = songs.filter(song => song.id !== id);
        saveAndRender();
    }
}

function searchSong() {
    const keyword = searchInput.value.toLowerCase();
    const filteredSongs = songs.filter(song =>
        song.title.toLowerCase().includes(keyword)
    );
    renderSongs(filteredSongs);
}

// Lưu vào LocalStorage và vẽ lại giao diện
function saveAndRender() {
    localStorage.setItem("songs", JSON.stringify(songs));
    renderSongs();
}

// Reset form về trạng thái "Thêm" ban đầu
function resetForm() {
    editId = null;
    formTitle.innerText = "🎵 Thêm bài hát";
    submitBtn.innerText = "Thêm";
}

// Gọi render lần đầu khi load trang
renderSongs();