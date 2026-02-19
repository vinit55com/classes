let data = document.getElementById('data');
let ul = document.getElementById('l1');
let l1 = document.createElement('li');
// let btn = document.createElement('button');

data.addEventListener('keyup', 
    (e) => {
        if (e.key === 'Enter') {
            // console.log(data.value);
            vinit(data.value);
            data.value = '';
        }

});

function vinit(a1) {
    let s1 = document.createElement('li');
    s1.innerText = a1;
    ul.append(s1);

    s1.innerHTML = `${a1}<i class="fa-solid fa-xmark" style="color: red;"></i>`
    let t1 = s1.querySelector('i');
    t1.addEventListener('click', () => {
        s1.remove();
    })
}