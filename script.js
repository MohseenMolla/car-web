// Year
    document.getElementById('yr').textContent = new Date().getFullYear();

   const video = document.getElementById('bgVideo');
const links = document.querySelectorAll('.video-links a');

links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault(); // stop page jump
    const newVideo = link.getAttribute('data-video');
    video.querySelector('source').setAttribute('src', newVideo);
    video.load();
    video.play();
  });
});
