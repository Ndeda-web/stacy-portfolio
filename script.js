let sections = document.querySelectorAll('section');
let navlinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
 sections.forEach(sec => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute('id');
    
    if (top >= offset && top < offset + height) {
        navlinks.forEach(link => {
        link.classList.remove('active');
        document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
        });
    }
 })

};
document.getElementById('myIcon').addEventListener('click', function() {
    alert('Icon clicked!');
});

document.getElementById('downloadCV').addEventListener('click', function () {
   const link = document.createElement('a');
   link.href = 'Stacy Cv.pdf'; // or 'assets/cv.pdf'
   link.download = 'Stacy_CV.pdf'; // optional: rename file on download
   document.body.appendChild(link);
   link.click();
   document.body.removeChild(link);
});


